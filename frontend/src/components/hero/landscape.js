// A 2D loss surface with one global minimum, a few local ones and some surface ripple.
// Positions are given as fractions of the canvas (u across, v down) and evaluated in
// aspect-corrected units (X = u * aspect, Y = v) so basins stay round on any screen.

const CONFIGS = {
  landscape: {
    bowl: 0.55,
    basins: [
      { u: 0.71, v: 0.4, depth: 1.0, sigma: 0.11, stretch: 1.9, angle: -0.45, kind: 'global' },
      { u: 0.4, v: 0.27, depth: 0.5, sigma: 0.058, stretch: 1.35, angle: 0.6, kind: 'local' },
      { u: 0.93, v: 0.5, depth: 0.42, sigma: 0.07, kind: 'local' },
      { u: 0.57, v: 0.71, depth: 0.3, sigma: 0.08, kind: 'local' }
    ],
    starts: [
      { opt: 'sgd', u: 0.31, v: 0.08 },
      { opt: 'momentum', u: 0.12, v: 0.2 },
      { opt: 'adam', u: 0.98, v: 0.1 }
    ]
  },
  portrait: {
    bowl: 0.6,
    basins: [
      { u: 0.62, v: 0.35, depth: 1.0, sigma: 0.08, stretch: 1.8, angle: -0.6, kind: 'global' },
      { u: 0.26, v: 0.22, depth: 0.5, sigma: 0.045, stretch: 1.3, angle: 0.5, kind: 'local' }
    ],
    starts: [
      { opt: 'sgd', u: 0.25, v: 0.17 },
      { opt: 'momentum', u: 0.08, v: 0.2 },
      { opt: 'adam', u: 0.95, v: 0.16 }
    ]
  }
};

const RIPPLE = { a1: 0.022, k1: 8.5, p1: 1.3, k2: 7.2, p2: 0.4, a2: 0.014, k3: 15, k4: 11, p3: 0.7 };

export const OPTIMIZERS = {
  sgd: { label: 'SGD', lr: 0.0032 },
  momentum: { label: 'Momentum', lr: 0.0016, beta: 0.94 },
  adam: { label: 'Adam', lr: 0.0065, beta1: 0.9, beta2: 0.999, eps: 1e-8 }
};

export function createField(kind, aspect) {
  const cfg = CONFIGS[kind];
  const basins = cfg.basins.map((b) => {
    const angle = b.angle || 0;
    const major = b.sigma * (b.stretch || 1);
    return {
      ...b,
      x: b.u * aspect,
      y: b.v,
      cos: Math.cos(angle),
      sin: Math.sin(angle),
      ia: 1 / (major * major),
      ib: 1 / (b.sigma * b.sigma)
    };
  });

  // Squared Mahalanobis distance to a basin, plus the rotated offsets needed for the gradient.
  const offset = (b, X, Y) => {
    const rx = X - b.x;
    const ry = Y - b.y;
    const a = b.cos * rx + b.sin * ry;
    const c = -b.sin * rx + b.cos * ry;
    return [a, c, a * a * b.ia + c * c * b.ib];
  };
  const centre = basins[0];
  const { a1, k1, p1, k2, p2, a2, k3, k4, p3 } = RIPPLE;

  const value = (X, Y) => {
    const dx = X - centre.x;
    const dy = Y - centre.y;
    let v = cfg.bowl * (dx * dx + dy * dy);
    for (const b of basins) {
      v -= b.depth * Math.exp(-offset(b, X, Y)[2] / 2);
    }
    v += a1 * Math.sin(k1 * X + p1) * Math.sin(k2 * Y + p2) + a2 * Math.sin(k3 * X - k4 * Y + p3);
    return v;
  };

  const gradient = (X, Y) => {
    let gx = 2 * cfg.bowl * (X - centre.x);
    let gy = 2 * cfg.bowl * (Y - centre.y);
    for (const b of basins) {
      const [a, c, d2] = offset(b, X, Y);
      const e = b.depth * Math.exp(-d2 / 2);
      const pa = a * b.ia;
      const pc = c * b.ib;
      gx += e * (pa * b.cos - pc * b.sin);
      gy += e * (pa * b.sin + pc * b.cos);
    }
    const c3 = a2 * Math.cos(k3 * X - k4 * Y + p3);
    gx += a1 * k1 * Math.cos(k1 * X + p1) * Math.sin(k2 * Y + p2) + k3 * c3;
    gy += a1 * k2 * Math.sin(k1 * X + p1) * Math.cos(k2 * Y + p2) - k4 * c3;
    return [gx, gy];
  };

  // The true minimum sits slightly off the global basin centre because of the bowl and ripple.
  let mx = centre.x;
  let my = centre.y;
  for (let i = 0; i < 400; i += 1) {
    const [gx, gy] = gradient(mx, my);
    mx -= 0.01 * gx;
    my -= 0.01 * gy;
  }
  const floor = value(mx, my);

  return {
    aspect,
    value,
    gradient,
    floor,
    basins,
    starts: cfg.starts,
    isGlobal: (X, Y) => Math.hypot(X - mx, Y - my) < 0.06
  };
}

export function createRun(field, opt, X, Y) {
  return { opt, X, Y, m: [0, 0], s: [0, 0], v: [0, 0], t: 0, still: 0, done: false, path: [[X, Y]] };
}

const MAX_STEPS = 520;

export function stepRun(field, run) {
  if (run.done) return;
  const [gx, gy] = field.gradient(run.X, run.Y);
  const o = OPTIMIZERS[run.opt];
  run.t += 1;
  let dx;
  let dy;

  if (run.opt === 'sgd') {
    dx = o.lr * gx;
    dy = o.lr * gy;
  } else if (run.opt === 'momentum') {
    run.v[0] = o.beta * run.v[0] + gx;
    run.v[1] = o.beta * run.v[1] + gy;
    dx = o.lr * run.v[0];
    dy = o.lr * run.v[1];
  } else {
    run.m[0] = o.beta1 * run.m[0] + (1 - o.beta1) * gx;
    run.m[1] = o.beta1 * run.m[1] + (1 - o.beta1) * gy;
    run.s[0] = o.beta2 * run.s[0] + (1 - o.beta2) * gx * gx;
    run.s[1] = o.beta2 * run.s[1] + (1 - o.beta2) * gy * gy;
    const c1 = 1 - o.beta1 ** run.t;
    const c2 = 1 - o.beta2 ** run.t;
    dx = (o.lr * (run.m[0] / c1)) / (Math.sqrt(run.s[0] / c2) + o.eps);
    dy = (o.lr * (run.m[1] / c1)) / (Math.sqrt(run.s[1] / c2) + o.eps);
  }

  run.X = Math.min(Math.max(run.X - dx, 0), field.aspect);
  run.Y = Math.min(Math.max(run.Y - dy, 0), 1);
  run.path.push([run.X, run.Y]);

  const moved = Math.hypot(dx, dy);
  run.still = moved < 4e-4 ? run.still + 1 : 0;
  if (run.still > 24 || run.t >= MAX_STEPS) run.done = true;
}

export function runLoss(field, run) {
  return Math.max(0, field.value(run.X, run.Y) - field.floor);
}
