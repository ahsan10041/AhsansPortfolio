import { createContext, useContext, useId } from 'react';

// Line illustrations for the project cards. Strokes marked `draw` trace themselves in when the
// card scrolls into view; a few elements keep a slow loop going while the card is on screen.

const Gradient = createContext('');

const rect = (x, y, w, h, r = 3) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

const ellipse = (cx, cy, rx, ry) =>
  `M${cx} ${cy - ry}A${rx} ${ry} 0 1 1 ${cx} ${cy + ry}A${rx} ${ry} 0 1 1 ${cx} ${cy - ry}Z`;

function Line({ d, delay = 0, width = 2, className = 'draw' }) {
  const id = useContext(Gradient);
  return (
    <path
      className={className}
      d={d}
      pathLength="1"
      fill="none"
      stroke={`url(#${id})`}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ '--d': `${delay}s` }}
    />
  );
}

function Dot({ x, y, r = 3, delay = 0, className = 'pop' }) {
  const id = useContext(Gradient);
  return (
    <circle className={className} cx={x} cy={y} r={r} fill={`url(#${id})`} style={{ '--d': `${delay}s` }} />
  );
}

function Label({ x, y, soft, delay = 0.9, children }) {
  return (
    <text
      x={x}
      y={y}
      className={`art-label fade${soft ? ' art-label--soft' : ''}`}
      style={{ '--d': `${delay}s` }}
    >
      {children}
    </text>
  );
}

function Face() {
  const id = useContext(Gradient);
  const dots = [
    [128, 82],
    [152, 82],
    [140, 99],
    [127, 114],
    [140, 118],
    [153, 114],
    [117, 74],
    [163, 74],
    [110, 99],
    [170, 99]
  ];
  return (
    <>
      <Line d={ellipse(140, 96, 38, 48)} />
      <Line
        d="M94 40h14M94 40v14M186 40h-14M186 40v14M94 152h14M94 152v-14M186 152h-14M186 152v-14"
        delay={0.3}
      />
      {dots.map(([x, y], i) => (
        <Dot key={`${x}-${y}`} x={x} y={y} r={2.6} delay={0.4 + i * 0.05} />
      ))}
      <rect className="scan" x="102" y="48" width="76" height="2" rx="1" fill={`url(#${id})`} />
      <Label x={200} y={56}>
        match found
      </Label>
      <Label x={200} y={76} soft delay={1}>
        live, not a photo
      </Label>
    </>
  );
}

function Pose() {
  const j = {
    neck: [140, 60],
    hip: [132, 104],
    lk: [160, 124],
    la: [150, 152],
    rk: [112, 126],
    ra: [118, 152],
    le: [164, 78],
    lw: [184, 66],
    re: [116, 80],
    rw: [98, 68]
  };
  const bones = [
    ['neck', 'hip'],
    ['hip', 'lk'],
    ['lk', 'la'],
    ['hip', 'rk'],
    ['rk', 'ra'],
    ['neck', 'le'],
    ['le', 'lw'],
    ['neck', 're'],
    ['re', 'rw']
  ];
  return (
    <>
      <Line d={ellipse(140, 44, 9, 9)} />
      {bones.map(([a, b], i) => (
        <Line key={a + b} d={`M${j[a][0]} ${j[a][1]}L${j[b][0]} ${j[b][1]}`} delay={0.1 + i * 0.06} />
      ))}
      {Object.entries(j).map(([k, [x, y]], i) => (
        <Dot key={k} x={x} y={y} r={3.2} delay={0.5 + i * 0.04} />
      ))}
      <Line d="M150 112a18 18 0 0 1 6 18" width={1.5} delay={0.8} className="draw pulse" />
      <Label x={200} y={112}>
        knee angle
      </Label>
      <Label x={200} y={132} soft delay={1}>
        good depth
      </Label>
    </>
  );
}

function Bars() {
  const id = useContext(Gradient);
  return (
    <>
      <Label x={70} y={30} soft delay={0}>
        processing time
      </Label>
      <Line d="M66 152H276" width={1.5} />
      <Line d={rect(96, 56, 44, 96)} delay={0.2} />
      <rect className="grow" x="178" y="108" width="44" height="44" rx="3" fill={`url(#${id})`} />
      <Label x={96} y={48} soft delay={0.5}>
        512 MB
      </Label>
      <Label x={178} y={100} delay={0.9}>
        1024 MB
      </Label>
      <Label x={234} y={132} delay={1.1}>
        2.18× faster
      </Label>
    </>
  );
}

function Schema() {
  return (
    <>
      <Line d={rect(58, 46, 78, 96)} />
      <Line d="M58 66h78M70 86h40M70 102h52M70 118h34" width={1.5} delay={0.3} />
      <Line d={rect(204, 46, 86, 96)} delay={0.2} />
      <Line d="M204 66h86M204 92h86M204 118h86M240 46v96" width={1.5} delay={0.5} />
      <Line d="M146 84h46" className="flow" />
      <Line d="M192 104h-46" className="flow flow--back" />
      <Label x={58} y={36} soft delay={0.6}>
        UML
      </Label>
      <Label x={204} y={36} soft delay={0.7}>
        SQL
      </Label>
    </>
  );
}

const ART = {
  'face-recognition': Face,
  kinesis: Pose,
  serverless: Bars,
  'uml-sql': Schema
};

export default function ProjectArt({ id }) {
  const gradient = `art-${useId().replace(/:/g, '')}`;
  const Art = ART[id];
  if (!Art) return null;
  return (
    <svg className="project-art" viewBox="0 0 340 190" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="40" y1="20" x2="300" y2="170">
          <stop offset="0" stopColor="#6f86ff" />
          <stop offset="0.55" stopColor="#a46dff" />
          <stop offset="1" stopColor="#ff7a4a" />
        </linearGradient>
      </defs>
      <Gradient.Provider value={gradient}>
        <Art />
      </Gradient.Provider>
    </svg>
  );
}
