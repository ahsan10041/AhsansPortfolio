// Point clouds the hero particles move between. Every generator returns `count`
// points as a flat Float32Array of xyz, roughly inside [-1.3, 1.3].

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomDirection(rand) {
  const u = rand() * 2 - 1;
  const a = rand() * Math.PI * 2;
  const r = Math.sqrt(1 - u * u);
  return [r * Math.cos(a), u, r * Math.sin(a)];
}

// A brain in side profile: front points to +x, the two hemispheres sit either side of z = 0.
// Points are rejection-sampled so they bunch up along folds, which makes the gyri readable.
export function brain(count, seed = 7) {
  const rand = rng(seed);
  const out = new Float32Array(count * 3);
  let i = 0;
  let guard = 0;
  while (i < count && guard < count * 60) {
    guard += 1;
    const pick = rand();
    let x;
    let y;
    let z;
    let keep;

    if (pick < 0.84) {
      const side = rand() < 0.5 ? -1 : 1;
      const [dx, dy, dz] = randomDirection(rand);
      const shell = rand() < 0.88 ? 1 : 0.7 + rand() * 0.25;
      x = dx * 1.0 * shell;
      y = dy * 0.68 * shell;
      let w = dz * 0.44 * shell;
      if (w * side < 0) w *= 0.18;
      z = side * 0.47 + w;
      if (x < -0.55) y *= 0.9 + (x + 1) * 0.2;
      if (y < -0.2) y = -0.2 + (y + 0.2) * 0.55;
      const temporal = Math.exp(-((x - 0.15) ** 2) / 0.12) * Math.max(0, -dy);
      y -= 0.16 * temporal;
      z += side * 0.06 * temporal;
      y += 0.12;

      const ridge =
        Math.sin(7.5 * x + 3.2 * Math.sin(5.5 * y + 2.5 * z)) *
        Math.cos(6.5 * y + 2.8 * Math.sin(6 * x - 1.5 * z));
      keep = 0.07 + 0.93 * Math.exp(-(ridge * ridge) / 0.02);
      const fissure = Math.exp(-(((x - 0.05) * 0.9 - y * 0.55 + 0.05) ** 2) / 0.0035) * (y < 0.15 ? 1 : 0);
      keep = Math.max(keep, fissure * 0.9) * (shell < 1 ? 0.35 : 1);
    } else if (pick < 0.97) {
      const [dx, dy, dz] = randomDirection(rand);
      x = -0.62 + dx * 0.34;
      y = -0.5 + dy * 0.2;
      z = dz * 0.6;
      keep = 0.25 + 0.75 * Math.exp(-(Math.sin(46 * dy) ** 2) / 0.05);
    } else {
      const t = rand();
      const a = rand() * Math.PI * 2;
      x = -0.22 - t * 0.1 + Math.cos(a) * 0.06;
      y = -0.4 - t * 0.38;
      z = Math.sin(a) * 0.08;
      keep = 0.35;
    }

    if (rand() < keep) {
      out[i * 3] = x * 1.12;
      out[i * 3 + 1] = y * 1.12;
      out[i * 3 + 2] = z * 1.12;
      i += 1;
    }
  }
  return out;
}

// Samples the filled pixels of a glyph drawn on an offscreen canvas and gives it depth.
export function glyph(count, text, seed = 11) {
  const rand = rng(seed);
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size / 2;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${size * 0.34}px 'Archivo Variable', Arial, sans-serif`;
  ctx.fillText(text, size / 2, size / 4 + size * 0.02);

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const filled = [];
  for (let py = 0; py < canvas.height; py += 1) {
    for (let px = 0; px < canvas.width; px += 1) {
      if (data[(py * canvas.width + px) * 4 + 3] > 140) filled.push(px, py);
    }
  }

  const out = new Float32Array(count * 3);
  const cells = filled.length / 2;
  for (let i = 0; i < count; i += 1) {
    const k = Math.floor(rand() * cells) * 2;
    const px = filled[k] + rand() - 0.5;
    const py = filled[k + 1] + rand() - 0.5;
    out[i * 3] = ((px - size / 2) / size) * 3.1;
    out[i * 3 + 1] = -((py - size / 4) / size) * 3.1;
    out[i * 3 + 2] = (rand() - 0.5) * 0.32;
  }
  return out;
}

// A wide, loose cloud used for the first frame so the shape assembles out of it.
export function nebula(count, seed = 3) {
  const rand = rng(seed);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const [dx, dy, dz] = randomDirection(rand);
    const r = 1.5 + rand() * 1.8;
    out[i * 3] = dx * r * 1.4;
    out[i * 3 + 1] = dy * r * 0.8;
    out[i * 3 + 2] = dz * r * 0.6;
  }
  return out;
}
