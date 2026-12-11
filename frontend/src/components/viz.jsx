import { useEffect, useId, useRef } from 'react';

const LAYERS = [
  { x: 40, n: 3 },
  { x: 132, n: 5 },
  { x: 224, n: 5 },
  { x: 318, n: 2 }
];

function nodeY(n, i) {
  const span = 34 * (n - 1);
  return 100 - span / 2 + i * 34;
}

// A small network with signals travelling forward, layer by layer.
export function NetViz({ running }) {
  const gid = `net-${useId().replace(/:/g, '')}`;
  const edges = [];
  LAYERS.slice(0, -1).forEach((layer, l) => {
    const next = LAYERS[l + 1];
    for (let a = 0; a < layer.n; a += 1) {
      for (let b = 0; b < next.n; b += 1) {
        edges.push({
          l,
          x1: layer.x,
          y1: nodeY(layer.n, a),
          x2: next.x,
          y2: nodeY(next.n, b),
          k: a * 7 + b * 3 + l
        });
      }
    }
  });

  return (
    <svg
      className={`viz${running ? '' : ' is-paused'}`}
      viewBox="0 0 360 200"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="30" x2="330" y1="0" y2="0">
          <stop offset="0" stopColor="#6f86ff" />
          <stop offset="0.6" stopColor="#a46dff" />
          <stop offset="1" stopColor="#ff7a4a" />
        </linearGradient>
      </defs>
      {edges.map((e) => (
        <line
          key={`${e.x1}-${e.y1}-${e.x2}-${e.y2}`}
          className="net__edge"
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
        />
      ))}
      {edges
        .filter((e) => e.k % 3 === 0)
        .map((e) => (
          <line
            key={`p-${e.x1}-${e.y1}-${e.x2}-${e.y2}`}
            className="net__pulse"
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            pathLength="100"
            stroke={`url(#${gid})`}
            style={{ animationDelay: `${e.l * 0.55 + (e.k % 5) * 0.06}s` }}
          />
        ))}
      {LAYERS.map((layer, l) =>
        Array.from({ length: layer.n }, (_, i) => (
          <circle
            key={`${l}-${i}`}
            className="net__node"
            cx={layer.x}
            cy={nodeY(layer.n, i)}
            r="7"
            stroke={`url(#${gid})`}
            style={{ animationDelay: `${l * 0.55 + 0.45}s` }}
          />
        ))
      )}
      <text className="viz__label" x="40" y="186" textAnchor="middle">
        input
      </text>
      <text className="viz__label" x="318" y="186" textAnchor="middle">
        prediction
      </text>
    </svg>
  );
}

const BOXES = [
  { id: 'client', x: 10, y: 82, w: 66, label: 'Client' },
  { id: 'api', x: 106, y: 82, w: 62, label: 'API' },
  { id: 'service', x: 198, y: 82, w: 72, label: 'Service' },
  { id: 'db', x: 292, y: 36, w: 60, label: 'Database' },
  { id: 'cache', x: 292, y: 128, w: 60, label: 'Cache' }
];

// Requests moving through a small backend, with responses coming back.
export function SystemViz({ running }) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !svg.pauseAnimations) return;
    if (running) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [running]);

  const toDb = 'M76 100H106M168 100H198M270 92C282 92 282 54 292 54';
  const toCache = 'M76 100H106M168 100H198M270 108C282 108 282 146 292 146';
  const routes = [
    { id: `${uid}-db`, d: 'M76 100H198M270 92C282 92 282 54 292 54', dur: 2.6, begin: 0, cls: 'packet' },
    {
      id: `${uid}-cache`,
      d: 'M76 100H198M270 108C282 108 282 146 292 146',
      dur: 2.2,
      begin: 1.1,
      cls: 'packet'
    },
    {
      id: `${uid}-back`,
      d: 'M292 54C282 54 282 92 270 92M198 100H76',
      dur: 2.4,
      begin: 1.6,
      cls: 'packet packet--back'
    }
  ];

  return (
    <svg
      ref={svgRef}
      className={`viz${running ? '' : ' is-paused'}`}
      viewBox="0 0 360 200"
      aria-hidden="true"
      focusable="false"
    >
      <path className="sys__wire" d={toDb} />
      <path className="sys__wire" d={toCache} />
      {routes.map((r) => (
        <path key={r.id} id={r.id} d={r.d} fill="none" stroke="none" />
      ))}
      {routes.map((r) => (
        <circle key={`dot-${r.id}`} className={r.cls} r="4">
          <animateMotion dur={`${r.dur}s`} begin={`${r.begin}s`} repeatCount="indefinite" rotate="auto">
            <mpath href={`#${r.id}`} />
          </animateMotion>
        </circle>
      ))}
      {BOXES.map((b) => (
        <g key={b.id} className="sys__box">
          <rect x={b.x} y={b.y} width={b.w} height="36" rx="7" />
          <text x={b.x + b.w / 2} y={b.y + 22} textAnchor="middle">
            {b.label}
          </text>
        </g>
      ))}
      <circle className="sys__status" cx="160" cy="89" r="3" />
    </svg>
  );
}
