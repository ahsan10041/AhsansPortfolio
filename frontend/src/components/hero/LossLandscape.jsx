import { useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { OPTIMIZERS, createField, createRun, runLoss, stepRun } from './landscape';

export const RUN_COLORS = {
  sgd: '#17191b',
  momentum: '#d9441a',
  adam: '#2a3df5'
};

const CELL = 6;
const LEVELS = 26;
const MAX_RUNS = 8;
const STEPS_PER_SECOND = 60;
const INK = '23 25 27';
const PAPER = '#e6e7e4';

// Marching squares edge table: for each of the 16 corner cases, pairs of cell edges to join.
// Edges: 0 top, 1 right, 2 bottom, 3 left.
const EDGES = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [
    [3, 0],
    [2, 1]
  ],
  [[0, 2]],
  [[3, 0]],
  [[3, 0]],
  [[0, 2]],
  [
    [3, 2],
    [0, 1]
  ],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  []
];

function sampleGrid(field, w, h) {
  const nx = Math.ceil(w / CELL) + 1;
  const ny = Math.ceil(h / CELL) + 1;
  const values = new Float32Array(nx * ny);
  let min = Infinity;
  let max = -Infinity;
  for (let j = 0; j < ny; j += 1) {
    for (let i = 0; i < nx; i += 1) {
      const v = field.value((i * CELL) / h, (j * CELL) / h);
      values[j * nx + i] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  return { nx, ny, values, min, max };
}

function traceLevel(ctx, grid, level) {
  const { nx, ny, values } = grid;
  const point = (edge, i, j, a, b, c, d) => {
    const x = i * CELL;
    const y = j * CELL;
    switch (edge) {
      case 0:
        return [x + ((level - a) / (b - a)) * CELL, y];
      case 1:
        return [x + CELL, y + ((level - b) / (c - b)) * CELL];
      case 2:
        return [x + ((level - d) / (c - d)) * CELL, y + CELL];
      default:
        return [x, y + ((level - a) / (d - a)) * CELL];
    }
  };

  for (let j = 0; j < ny - 1; j += 1) {
    for (let i = 0; i < nx - 1; i += 1) {
      const a = values[j * nx + i];
      const b = values[j * nx + i + 1];
      const c = values[(j + 1) * nx + i + 1];
      const d = values[(j + 1) * nx + i];
      const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
      for (const [e1, e2] of EDGES[code]) {
        const p1 = point(e1, i, j, a, b, c, d);
        const p2 = point(e2, i, j, a, b, c, d);
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
      }
    }
  }
}

function settle(field, x, y) {
  let X = x;
  let Y = y;
  for (let i = 0; i < 300; i += 1) {
    const [gx, gy] = field.gradient(X, Y);
    X -= 0.004 * gx;
    Y -= 0.004 * gy;
  }
  return [X, Y];
}

function drawMap(canvas, field, w, h, dpr) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const grid = sampleGrid(field, w, h);
  const step = (grid.max - grid.min) / (LEVELS + 1);
  for (let k = 1; k <= LEVELS; k += 1) {
    const index = k % 5 === 0;
    ctx.beginPath();
    traceLevel(ctx, grid, grid.min + k * step);
    ctx.strokeStyle = `rgb(${INK} / ${index ? 0.34 : 0.15})`;
    ctx.lineWidth = index ? 1.3 : 0.9;
    ctx.stroke();
  }

  ctx.font = "500 12px 'Archivo Variable', Arial, sans-serif";
  ctx.textBaseline = 'middle';
  const labels = [];
  const marked = [];
  field.basins.forEach((basin) => {
    const [X, Y] = settle(field, basin.x, basin.y);
    // A shallow basin can drain into a deeper one; only mark minima that actually exist.
    if (Math.hypot(X - basin.x, Y - basin.y) > basin.sigma) return;
    if (marked.some(([mx, my]) => Math.hypot(X - mx, Y - my) < 0.03)) return;
    marked.push([X, Y]);
    const x = X * h;
    const y = Y * h;
    ctx.strokeStyle = `rgb(${INK} / 0.7)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 5, y);
    ctx.lineTo(x + 5, y);
    ctx.moveTo(x, y - 5);
    ctx.lineTo(x, y + 5);
    ctx.stroke();
    const text = basin.kind === 'global' ? 'global minimum' : 'local minimum';
    const tw = ctx.measureText(text).width;
    const left = x + tw + 16 > w ? x - tw - 8 : x + 8;
    ctx.fillStyle = `rgb(${INK} / 0.62)`;
    ctx.fillText(text, left, y + 13);
    labels.push({ x: left - 4, y: y + 4, w: tw + 8, h: 18 });
  });
  return labels;
}

const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function drawRuns(canvas, field, runs, w, h, dpr, reserved = []) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.font = "600 12.5px 'Archivo Variable', Arial, sans-serif";
  ctx.textBaseline = 'middle';
  const placed = [...reserved];

  runs.forEach((run, index) => {
    const fresh = index >= runs.length - 3;
    const color = RUN_COLORS[run.opt];
    ctx.globalAlpha = fresh ? 1 : 0.3;

    const [sx, sy] = run.path[0];
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(sx * h, sy * h, 4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2.25;
    ctx.beginPath();
    run.path.forEach(([X, Y], i) => (i ? ctx.lineTo(X * h, Y * h) : ctx.moveTo(X * h, Y * h)));
    ctx.stroke();

    const x = run.X * h;
    const y = run.Y * h;
    ctx.fillStyle = color;
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Labels go on top of every trail so later runs never strike through earlier labels.
  runs.slice(-3).forEach((run) => {
    const x = run.X * h;
    const y = run.Y * h;
    const text = `${OPTIMIZERS[run.opt].label} ${runLoss(field, run).toFixed(3)}`;
    const tw = ctx.measureText(text).width;
    const left = x + tw + 22 > w ? x - tw - 18 : x + 10;
    const box = { x: left - 4, y: y - 18, w: tw + 8, h: 17 };
    for (let tries = 0; tries < 6 && placed.some((p) => overlaps(p, box)); tries += 1) box.y -= 19;
    placed.push(box);
    ctx.fillStyle = 'rgb(230 231 228 / 0.9)';
    ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.fillStyle = RUN_COLORS[run.opt];
    ctx.fillText(text, left, box.y + 8.5);
  });
}

function summarise(field, runs) {
  return runs
    .slice(-3)
    .map((run) => ({
      id: run.id,
      opt: run.opt,
      step: run.t,
      loss: runLoss(field, run),
      done: run.done,
      global: field.isGlobal(run.X, run.Y)
    }))
    .reverse();
}

export default function LossLandscape({ ref, kind, optimizer, instant, onRuns }) {
  const wrapRef = useRef(null);
  const mapRef = useRef(null);
  const runsRef = useRef(null);
  const state = useRef({
    field: null,
    runs: [],
    labels: [],
    w: 0,
    h: 0,
    dpr: 1,
    raf: 0,
    last: 0,
    carry: 0,
    nextId: 1
  });
  const onRunsRef = useRef(onRuns);
  onRunsRef.current = onRuns;

  const report = useCallback(() => {
    const s = state.current;
    if (s.field) onRunsRef.current?.(summarise(s.field, s.runs));
  }, []);

  const frame = useCallback(
    (now) => {
      const s = state.current;
      const elapsed = Math.min(now - s.last, 100);
      s.last = now;
      s.carry += (elapsed / 1000) * STEPS_PER_SECOND;
      const steps = Math.floor(s.carry);
      s.carry -= steps;
      for (let k = 0; k < steps; k += 1) s.runs.forEach((run) => stepRun(s.field, run));
      drawRuns(runsRef.current, s.field, s.runs, s.w, s.h, s.dpr, s.labels);
      report();
      if (s.runs.some((run) => !run.done)) {
        s.raf = requestAnimationFrame(frame);
      } else {
        s.raf = 0;
      }
    },
    [report]
  );

  const animate = useCallback(() => {
    const s = state.current;
    if (instant) {
      s.runs.forEach((run) => {
        while (!run.done) stepRun(s.field, run);
      });
      drawRuns(runsRef.current, s.field, s.runs, s.w, s.h, s.dpr, s.labels);
      report();
      return;
    }
    if (!s.raf) {
      s.last = performance.now();
      s.carry = 0;
      s.raf = requestAnimationFrame(frame);
    }
  }, [frame, instant, report]);

  const spawn = useCallback(
    (opt, X, Y) => {
      const s = state.current;
      if (!s.field) return;
      const run = createRun(s.field, opt, X, Y);
      run.id = s.nextId;
      s.nextId += 1;
      s.runs = [...s.runs, run].slice(-MAX_RUNS);
      animate();
    },
    [animate]
  );

  useImperativeHandle(
    ref,
    () => ({
      randomRun(opt) {
        const s = state.current;
        if (!s.field) return;
        let best = null;
        for (let i = 0; i < 24; i += 1) {
          const X = Math.random() * s.field.aspect;
          const Y = Math.random() * 0.55;
          const v = s.field.value(X, Y);
          if (!best || v > best.v) best = { X, Y, v };
        }
        spawn(opt, best.X, best.Y);
      }
    }),
    [spawn]
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    const s = state.current;
    let intro = 0;

    const layout = () => {
      const { width: w, height: h } = wrap.getBoundingClientRect();
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sizeChanged = Math.abs(w - s.w) > 1 || Math.abs(h - s.h) > 1 || dpr !== s.dpr;
      if (!sizeChanged && s.field) return;
      const firstRun = !s.field;
      const oldAspect = s.field ? s.field.aspect : null;

      s.w = w;
      s.h = h;
      s.dpr = dpr;
      [mapRef.current, runsRef.current].forEach((canvas) => {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      });
      s.field = createField(kind, w / h);

      if (oldAspect) {
        const ratio = s.field.aspect / oldAspect;
        s.runs.forEach((run) => {
          run.X *= ratio;
          run.path = run.path.map(([X, Y]) => [X * ratio, Y]);
        });
      }

      s.labels = drawMap(mapRef.current, s.field, w, h, dpr);
      drawRuns(runsRef.current, s.field, s.runs, w, h, dpr, s.labels);

      if (firstRun) {
        intro = window.setTimeout(
          () => {
            s.field.starts.forEach((start) => spawn(start.opt, start.u * s.field.aspect, start.v));
          },
          instant ? 0 : 450
        );
      }
    };

    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    let alive = true;
    let observer = null;
    ready.then(() => {
      if (!alive) return;
      layout();
      observer = new ResizeObserver(layout);
      observer.observe(wrap);
    });

    return () => {
      alive = false;
      window.clearTimeout(intro);
      if (observer) observer.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.field = null;
      s.runs = [];
      s.w = 0;
      s.h = 0;
    };
  }, [kind, instant, spawn]);

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    const s = state.current;
    if (!s.field) return;
    const rect = wrapRef.current.getBoundingClientRect();
    spawn(optimizer, (event.clientX - rect.left) / s.h, (event.clientY - rect.top) / s.h);
  };

  return (
    <div ref={wrapRef} className="landscape" onPointerDown={onPointerDown} aria-hidden="true">
      <canvas ref={mapRef} className="landscape__layer" />
      <canvas ref={runsRef} className="landscape__layer" />
    </div>
  );
}
