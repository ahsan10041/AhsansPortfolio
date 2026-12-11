import { useEffect, useRef } from 'react';
import { brain, glyph, nebula } from './shapes';

const VERTEX = `
attribute vec3 aStart;
attribute vec3 aBrain;
attribute vec3 aCode;
attribute vec2 aSeed;

uniform float uTime;
uniform float uMix;
uniform float uAssemble;
uniform float uTurb;
uniform float uRotY;
uniform float uRotX;
uniform float uAspect;
uniform float uScale;
uniform float uPointSize;
uniform float uMouseForce;
uniform vec2 uOffset;
uniform vec2 uMouse;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float s = aSeed.x;
  vec3 shape = mix(aBrain, aCode, uMix);
  vec3 p = mix(aStart, shape, uAssemble);

  vec3 n = vec3(
    sin(p.y * 2.3 + uTime * 0.9 + s * 6.283),
    sin(p.z * 2.1 + uTime * 1.1 + s * 12.0),
    sin(p.x * 2.7 + uTime * 0.8 + s * 3.0)
  );
  p += n * (0.012 + uTurb * 0.26);

  float cy = cos(uRotY);
  float sy = sin(uRotY);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  float cx = cos(uRotX);
  float sx = sin(uRotX);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);

  float depth = 4.2 - p.z;
  vec2 ndc = p.xy * uScale * (4.2 / depth);
  ndc.x /= uAspect;
  ndc += uOffset;

  vec2 d = ndc - uMouse;
  d.x *= uAspect;
  float l = length(d);
  float push = uMouseForce * smoothstep(0.34, 0.0, l) * 0.11;
  if (l > 0.0001) ndc += normalize(d) * push * vec2(1.0 / uAspect, 1.0);

  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = min(uPointSize * aSeed.y * (4.2 / max(depth, 0.5)), uPointSize * 2.4);

  float g = clamp(0.5 + p.y * 0.34 + p.x * 0.22 + (s - 0.5) * 0.3, 0.0, 1.0);
  vec3 blue = vec3(0.27, 0.45, 1.0);
  vec3 violet = vec3(0.62, 0.36, 1.0);
  vec3 coral = vec3(1.0, 0.47, 0.29);
  vColor = mix(blue, violet, smoothstep(0.1, 0.55, g));
  vColor = mix(vColor, coral, smoothstep(0.6, 0.95, g));
  vAlpha = (0.34 + 0.66 * s) * smoothstep(-1.9, 1.0, p.z);
}
`;

const FRAGMENT = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, r) * vAlpha;
  gl_FragColor = vec4(vColor * a, a);
}
`;

const ASSEMBLE_S = 2.4;
const HOLD_S = 4.2;
const MORPH_S = 1.9;
const CYCLE_S = 2 * (HOLD_S + MORPH_S);

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Where we are in the brain -> code -> brain loop: 0 is the brain, 1 the code glyph.
export function morphAt(seconds) {
  const t = Math.max(0, seconds - ASSEMBLE_S) % CYCLE_S;
  if (t < HOLD_S) return { mix: 0, turb: 0 };
  if (t < HOLD_S + MORPH_S) {
    const k = (t - HOLD_S) / MORPH_S;
    return { mix: ease(k), turb: Math.sin(Math.PI * k) };
  }
  if (t < 2 * HOLD_S + MORPH_S) return { mix: 1, turb: 0 };
  const k = (t - 2 * HOLD_S - MORPH_S) / MORPH_S;
  return { mix: 1 - ease(k), turb: Math.sin(Math.PI * k) };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

function makeSeeds(count) {
  const seeds = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    const r = Math.sin(i * 12.9898) * 43758.5453;
    seeds[i * 2] = r - Math.floor(r);
    const q = Math.sin(i * 78.233) * 12543.123;
    seeds[i * 2 + 1] = 0.55 + (q - Math.floor(q)) * 1.25;
  }
  return seeds;
}

function createGLRenderer(canvas, count) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffers = [];
  const attribute = (name, data, size) => {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  attribute('aStart', nebula(count), 3);
  attribute('aBrain', brain(count), 3);
  attribute('aCode', glyph(count, '</>'), 3);
  attribute('aSeed', makeSeeds(count), 2);

  const u = {};
  [
    'uTime',
    'uMix',
    'uAssemble',
    'uTurb',
    'uRotY',
    'uRotX',
    'uAspect',
    'uScale',
    'uPointSize',
    'uMouseForce',
    'uOffset',
    'uMouse'
  ].forEach((name) => {
    u[name] = gl.getUniformLocation(program, name);
  });

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(0, 0, 0, 0);

  return {
    resize() {
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(p) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.uTime, p.time);
      gl.uniform1f(u.uMix, p.mix);
      gl.uniform1f(u.uAssemble, p.assemble);
      gl.uniform1f(u.uTurb, p.turb);
      gl.uniform1f(u.uRotY, p.rotY);
      gl.uniform1f(u.uRotX, p.rotX);
      gl.uniform1f(u.uAspect, p.aspect);
      gl.uniform1f(u.uScale, p.scale);
      gl.uniform1f(u.uPointSize, p.pointSize * p.dpr);
      gl.uniform1f(u.uMouseForce, p.mouseForce);
      gl.uniform2f(u.uOffset, p.offsetX, p.offsetY);
      gl.uniform2f(u.uMouse, p.mouseX, p.mouseY);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    destroy() {
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
    }
  };
}

// Same maths as the vertex shader, run on the CPU for browsers without WebGL.
// Particles are bucketed by colour and brightness so each bucket is one fill call.
function create2DRenderer(canvas, count) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const start = nebula(count);
  const brainPts = brain(count);
  const code = glyph(count, '</>');
  const seeds = makeSeeds(count);

  const palette = [
    [69, 115, 255],
    [104, 100, 255],
    [158, 92, 255],
    [205, 104, 196],
    [255, 120, 74]
  ];
  const levels = [0.35, 0.6, 0.85];
  const buckets = palette.flatMap((rgb) =>
    levels.map((a) => ({ style: `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`, items: [] }))
  );
  for (let i = 0; i < count; i += 1) {
    const x = brainPts[i * 3];
    const y = brainPts[i * 3 + 1];
    const s = seeds[i * 2];
    const g = Math.min(Math.max(0.5 + y * 0.34 + x * 0.22 + (s - 0.5) * 0.3, 0), 1);
    const c = Math.min(palette.length - 1, Math.floor(g * palette.length));
    const a = Math.min(levels.length - 1, Math.floor(s * levels.length));
    buckets[c * levels.length + a].items.push(i);
  }

  return {
    resize() {},
    draw(p) {
      const w = canvas.width / p.dpr;
      const h = canvas.height / p.dpr;
      ctx.setTransform(p.dpr, 0, 0, p.dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      const cy = Math.cos(p.rotY);
      const sy = Math.sin(p.rotY);
      const cx = Math.cos(p.rotX);
      const sx = Math.sin(p.rotX);
      const amp = 0.012 + p.turb * 0.26;

      buckets.forEach((bucket) => {
        ctx.fillStyle = bucket.style;
        ctx.beginPath();
        bucket.items.forEach((i) => {
          const k = i * 3;
          const s = seeds[i * 2];
          let x = start[k] + (brainPts[k] + (code[k] - brainPts[k]) * p.mix - start[k]) * p.assemble;
          let y =
            start[k + 1] +
            (brainPts[k + 1] + (code[k + 1] - brainPts[k + 1]) * p.mix - start[k + 1]) * p.assemble;
          let z =
            start[k + 2] +
            (brainPts[k + 2] + (code[k + 2] - brainPts[k + 2]) * p.mix - start[k + 2]) * p.assemble;
          const nx = Math.sin(y * 2.3 + p.time * 0.9 + s * 6.283);
          const ny = Math.sin(z * 2.1 + p.time * 1.1 + s * 12.0);
          const nz = Math.sin(x * 2.7 + p.time * 0.8 + s * 3.0);
          x += nx * amp;
          y += ny * amp;
          z += nz * amp;
          const rx = cy * x + sy * z;
          const rz = -sy * x + cy * z;
          const ry = cx * y - sx * rz;
          const fz = sx * y + cx * rz;
          const depth = 4.2 - fz;
          if (depth < 0.5) return;
          const f = (p.scale * 4.2) / depth;
          let ndcX = (rx * f) / p.aspect + p.offsetX;
          let ndcY = ry * f + p.offsetY;
          const dx = (ndcX - p.mouseX) * p.aspect;
          const dy = ndcY - p.mouseY;
          const l = Math.hypot(dx, dy);
          if (p.mouseForce > 0 && l < 0.34 && l > 0.0001) {
            const t = 1 - l / 0.34;
            const push = p.mouseForce * t * t * (3 - 2 * t) * 0.11;
            ndcX += ((dx / l) * push) / p.aspect;
            ndcY += (dy / l) * push;
          }
          const size = Math.min((p.pointSize * seeds[i * 2 + 1] * 4.2) / depth, p.pointSize * 2.4);
          const px = ((ndcX + 1) / 2) * w;
          const py = ((1 - ndcY) / 2) * h;
          ctx.rect(px - size / 2, py - size / 2, size, size);
        });
        ctx.fill();
      });
      ctx.globalCompositeOperation = 'source-over';
    },
    destroy() {}
  };
}

export default function NeuralForm({ layout, still, onPhase }) {
  const canvasRef = useRef(null);
  const onPhaseRef = useRef(onPhase);
  onPhaseRef.current = onPhase;

  useEffect(() => {
    let alive = true;
    let teardown = null;
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      if (alive) teardown = setup(canvasRef.current, layout, still, onPhaseRef);
    });
    return () => {
      alive = false;
      if (teardown) teardown();
    };
  }, [layout, still]);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}

function setup(canvas, layout, still, onPhaseRef) {
  const stacked = layout === 'stacked';
  const renderer =
    createGLRenderer(canvas, stacked ? 18000 : 34000) || create2DRenderer(canvas, stacked ? 5000 : 9000);
  if (!renderer) return null;

  const pointer = { x: 0, y: 0, force: 0, target: 0, tiltX: 0, tiltY: 0 };
  let width = 0;
  let height = 0;
  let dpr = 1;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    renderer.resize();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  const onMove = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointer.target = 1;
  };
  const onLeave = () => {
    pointer.target = 0;
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(canvas);

  let raf = 0;
  let lastPhase = -1;
  const startedAt = performance.now();

  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    if (!visible || !width) return;
    const seconds = still ? 60 : (now - startedAt) / 1000;
    const assemble = still ? 1 : ease(Math.min(seconds / ASSEMBLE_S, 1));
    const { mix, turb } = still ? { mix: 0, turb: 0 } : morphAt(seconds);

    pointer.force += (pointer.target - pointer.force) * 0.06;
    pointer.tiltX += (pointer.x * pointer.target - pointer.tiltX) * 0.04;
    pointer.tiltY += (pointer.y * pointer.target - pointer.tiltY) * 0.04;

    const aspect = width / height;
    renderer.draw({
      time: seconds,
      mix,
      assemble,
      turb: turb + (1 - assemble) * 0.6,
      rotY: (still ? -0.35 : -0.25 + 0.5 * Math.sin(seconds * 0.3)) + pointer.tiltX * 0.35,
      rotX: -0.22 - pointer.tiltY * 0.2,
      aspect,
      scale: stacked ? Math.min(0.4, 0.6 * aspect) : Math.min(0.5, 0.33 * aspect),
      pointSize: stacked ? 2.0 : 2.3,
      dpr,
      mouseForce: still ? 0 : pointer.force,
      offsetX: stacked ? 0 : 0.5,
      offsetY: stacked ? 0.53 : 0.02,
      mouseX: pointer.x,
      mouseY: pointer.y
    });

    const phase = mix > 0.5 ? 1 : 0;
    if (phase !== lastPhase) {
      lastPhase = phase;
      onPhaseRef.current?.(phase === 1 ? 'code' : 'brain');
    }
    if (still) cancelAnimationFrame(raf);
  };
  raf = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
    renderer.destroy();
  };
}
