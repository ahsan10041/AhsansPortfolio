import { createContext, useContext, useId } from 'react';

// Small line illustrations that show what each project does at a glance.

const Gradient = createContext('');

function useStroke() {
  const id = useContext(Gradient);
  return { paint: `url(#${id})`, stroke: { ...stroke, stroke: `url(#${id})` } };
}

const stroke = {
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};

function Face() {
  const { paint, stroke } = useStroke();
  const dots = [
    [128, 78],
    [152, 78],
    [140, 96],
    [126, 112],
    [140, 116],
    [154, 112],
    [116, 70],
    [164, 70],
    [140, 60],
    [110, 96],
    [170, 96]
  ];
  return (
    <>
      <ellipse cx="140" cy="92" rx="38" ry="48" {...stroke} />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={paint} />
      ))}
      <path
        d="M96 40h14M96 40v14M184 40h-14M184 40v14M96 146h14M96 146v-14M184 146h-14M184 146v-14"
        {...stroke}
      />
      <text x="196" y="52" className="art-label">
        match found
      </text>
      <text x="196" y="72" className="art-label art-label--soft">
        live, not a photo
      </text>
    </>
  );
}

function Pose() {
  const { paint, stroke } = useStroke();
  const j = {
    head: [140, 42],
    neck: [140, 58],
    hip: [132, 104],
    lk: [160, 124],
    la: [150, 152],
    rk: [112, 126],
    ra: [118, 152],
    le: [164, 76],
    lw: [184, 64],
    re: [116, 78],
    rw: [98, 66]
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
      <circle cx={j.head[0]} cy={j.head[1]} r="9" {...stroke} />
      {bones.map(([a, b]) => (
        <line key={a + b} x1={j[a][0]} y1={j[a][1]} x2={j[b][0]} y2={j[b][1]} {...stroke} />
      ))}
      {Object.entries(j).map(([k, [x, y]]) =>
        k === 'head' ? null : <circle key={k} cx={x} cy={y} r="3.2" fill={paint} />
      )}
      <path d="M150 112a18 18 0 0 1 6 18" {...stroke} strokeWidth="1.5" />
      <text x="196" y="112" className="art-label">
        knee angle
      </text>
      <text x="196" y="132" className="art-label art-label--soft">
        good depth
      </text>
    </>
  );
}

function Bars() {
  const { paint, stroke } = useStroke();
  return (
    <>
      <path d="M70 150h200" {...stroke} strokeWidth="1.5" />
      <rect x="96" y="54" width="44" height="96" rx="3" {...stroke} />
      <rect x="176" y="106" width="44" height="44" rx="3" fill={paint} opacity="0.9" />
      <text x="96" y="44" className="art-label art-label--soft">
        512 MB
      </text>
      <text x="176" y="96" className="art-label">
        1024 MB
      </text>
      <text x="232" y="128" className="art-label">
        2.18×
      </text>
    </>
  );
}

function Car() {
  const { stroke } = useStroke();
  return (
    <>
      <path
        d="M62 128h18a16 16 0 0 0 32 0h76a16 16 0 0 0 32 0h22v-22l-20-8-26-26H118l-28 26-28 8z"
        {...stroke}
      />
      <circle cx="96" cy="128" r="12" {...stroke} />
      <circle cx="204" cy="128" r="12" {...stroke} />
      <rect x="150" y="82" width="46" height="34" {...stroke} strokeDasharray="5 4" />
      <text x="150" y="72" className="art-label">
        dent, moderate
      </text>
    </>
  );
}

function Schema() {
  const { stroke } = useStroke();
  return (
    <>
      <rect x="58" y="46" width="78" height="92" rx="3" {...stroke} />
      <path d="M58 66h78M70 84h40M70 100h52M70 116h34" {...stroke} strokeWidth="1.5" />
      <rect x="196" y="46" width="86" height="92" rx="3" {...stroke} />
      <path d="M196 66h86M196 90h86M196 114h86M232 46v92" {...stroke} strokeWidth="1.5" />
      <path d="M146 82h40l-8-6M186 102h-40l8 6" {...stroke} />
      <text x="58" y="36" className="art-label art-label--soft">
        UML
      </text>
      <text x="196" y="36" className="art-label art-label--soft">
        SQL
      </text>
    </>
  );
}

function Leaf() {
  const { paint, stroke } = useStroke();
  return (
    <>
      <path d="M92 146C88 92 126 52 196 44c6 70-34 110-104 102z" {...stroke} />
      <path
        d="M92 146c30-30 58-60 104-102M130 106l-12-22M152 84l-6-26M118 120l-22-6"
        {...stroke}
        strokeWidth="1.5"
      />
      <circle cx="150" cy="104" r="7" fill={paint} opacity="0.85" />
      <circle cx="170" cy="78" r="5" fill={paint} opacity="0.85" />
      <circle cx="132" cy="128" r="4" fill={paint} opacity="0.85" />
      <text x="206" y="98" className="art-label">
        leaf spot
      </text>
      <text x="206" y="118" className="art-label art-label--soft">
        disease found
      </text>
    </>
  );
}

const ART = {
  'face-recognition': Face,
  kinesis: Pose,
  serverless: Bars,
  'car-damage': Car,
  'uml-sql': Schema,
  'cotton-disease': Leaf
};

export default function ProjectArt({ id }) {
  const gradient = `art-${useId().replace(/:/g, '')}`;
  const Art = ART[id];
  if (!Art) return null;
  return (
    <svg className="project-art" viewBox="0 0 340 190" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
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
