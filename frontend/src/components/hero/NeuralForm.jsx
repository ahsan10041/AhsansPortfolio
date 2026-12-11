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
  p += n * (0.012 + uTurb * 0.34);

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
  gl_PointSize = uPointSize * aSeed.y * (4.2 / depth);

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
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);

  const count = layout === 'stacked' ? 18000 : 34000;
  const seeds = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    const r = Math.sin(i * 12.9898) * 43758.5453;
    seeds[i * 2] = r - Math.floor(r);
    const q = Math.sin(i * 78.233) * 12543.123;
    seeds[i * 2 + 1] = 0.55 + (q - Math.floor(q)) * 1.25;
  }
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
  attribute('aSeed', seeds, 2);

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
    gl.viewport(0, 0, canvas.width, canvas.height);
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
  const start = performance.now();

  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    if (!visible || !width) return;
    const seconds = still ? 60 : (now - start) / 1000;
    const assemble = still ? 1 : ease(Math.min(seconds / ASSEMBLE_S, 1));
    const { mix, turb } = still ? { mix: 0, turb: 0 } : morphAt(seconds);

    pointer.force += (pointer.target - pointer.force) * 0.06;
    pointer.tiltX += (pointer.x * pointer.target - pointer.tiltX) * 0.04;
    pointer.tiltY += (pointer.y * pointer.target - pointer.tiltY) * 0.04;

    const aspect = width / height;
    const stacked = layout === 'stacked';
    const scale = stacked ? Math.min(0.4, 0.6 * aspect) : Math.min(0.5, 0.33 * aspect);
    const offsetX = stacked ? 0 : 0.5;
    const offsetY = stacked ? 0.53 : 0.02;

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.uTime, seconds);
    gl.uniform1f(u.uMix, mix);
    gl.uniform1f(u.uAssemble, assemble);
    gl.uniform1f(u.uTurb, turb + (1 - assemble) * 0.6);
    gl.uniform1f(u.uRotY, (still ? -0.35 : -0.25 + 0.5 * Math.sin(seconds * 0.3)) + pointer.tiltX * 0.35);
    gl.uniform1f(u.uRotX, -0.22 - pointer.tiltY * 0.2);
    gl.uniform1f(u.uAspect, aspect);
    gl.uniform1f(u.uScale, scale);
    gl.uniform1f(u.uPointSize, (stacked ? 2.0 : 2.3) * dpr);
    gl.uniform1f(u.uMouseForce, still ? 0 : pointer.force);
    gl.uniform2f(u.uOffset, offsetX, offsetY);
    gl.uniform2f(u.uMouse, pointer.x, pointer.y);
    gl.drawArrays(gl.POINTS, 0, count);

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
    buffers.forEach((b) => gl.deleteBuffer(b));
    gl.deleteProgram(program);
  };
}
