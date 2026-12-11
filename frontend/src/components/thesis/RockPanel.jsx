import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { LAYOUTS, PIGMENTS, SHAPES, SIGNAL } from './rockArt';

export const SCAN_MS = 1800;
export const STAGES = ['idle', 'detect', 'classify', 'segment', 'done'];

const TAG_H = 22;
const TAG_PAD = 7;

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0;
  return h;
}

function transformFor(fig) {
  const sx = fig.flip ? -fig.s : fig.s;
  return `translate(${fig.x} ${fig.y}) scale(${sx} ${fig.s})`;
}

function Silhouette({ shape }) {
  return SHAPES[shape].parts.map((part, i) =>
    part.stroke ? (
      <path
        key={i}
        d={part.d}
        fill="none"
        stroke="currentColor"
        strokeWidth={part.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path key={i} d={part.d} fill="currentColor" />
    )
  );
}

// Places a detection box the way a real detector would: a little loose, never pixel-perfect.
function toBox(fig, local) {
  const { s } = fig;
  const left = fig.flip ? fig.x - s * (local.x + local.width) : fig.x + s * local.x;
  const top = fig.y + s * local.y;
  const h = hash(fig.id);
  const jx = ((h & 7) - 3.5) * 0.8;
  const jy = (((h >> 3) & 7) - 3.5) * 0.8;
  const pad = 5 + ((h >> 6) & 3);
  return {
    x: left - pad + jx,
    y: top - pad + jy,
    w: s * local.width + pad * 2,
    h: s * local.height + pad * 2
  };
}

function Tag({ text, x, y, className }) {
  const textRef = useRef(null);
  const [width, setWidth] = useState(text.length * 7.2 + TAG_PAD * 2);

  useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      if (alive && textRef.current) {
        setWidth(textRef.current.getComputedTextLength() + TAG_PAD * 2);
      }
    };
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    return () => {
      alive = false;
    };
  }, [text]);

  return (
    <g className={className} transform={`translate(${x} ${y})`}>
      <rect width={width} height={TAG_H} />
      <text ref={textRef} x={TAG_PAD} y={TAG_H - 6.5}>
        {text}
      </text>
    </g>
  );
}

function Detection({ fig, box, order }) {
  const tagY = box.y - TAG_H < 6 ? box.y : box.y - TAG_H;
  const delay = Math.round(SCAN_MS * ((box.x + box.w / 2) / LAYOUTS[fig.layout].width));
  const path = `M${box.x} ${box.y}h${box.w}v${box.h}h${-box.w}Z`;

  return (
    <g className="det" style={{ '--d': `${delay}ms`, '--i': order }}>
      <g className="det__mask" filter="url(#seg-mask)">
        <g transform={transformFor(fig)}>
          <Silhouette shape={fig.shape} />
        </g>
      </g>
      <path className="det__box" d={path} pathLength="1" />
      <Tag className="det__tag det__tag--det" text={`figure ${fig.det.toFixed(2)}`} x={box.x} y={tagY} />
      <Tag
        className="det__tag det__tag--cls"
        text={`${fig.label} ${fig.cls.toFixed(2)}`}
        x={box.x}
        y={tagY}
      />
      <rect className="det__hit" x={box.x} y={box.y} width={box.w} height={box.h} />
    </g>
  );
}

export default function RockPanel({ layoutName, stage, instant }) {
  const layout = LAYOUTS[layoutName];
  const figures = useMemo(
    () => layout.figures.map((fig) => ({ ...fig, layout: layoutName })),
    [layout, layoutName]
  );
  const shapeRefs = useRef({});
  const paintRef = useRef(null);
  const [boxes, setBoxes] = useState(null);
  const [paintUrl, setPaintUrl] = useState(null);
  const [paintLoaded, setPaintLoaded] = useState(false);

  // Measure the figures on the live SVG, then freeze the weathered paint into an image.
  // Redrawing the turbulence filters while the overlay animates is far too slow.
  useLayoutEffect(() => {
    const next = {};
    figures.forEach((fig) => {
      const el = shapeRefs.current[fig.id];
      if (el) next[fig.id] = toBox(fig, el.getBBox());
    });
    setBoxes(next);

    const markup = new XMLSerializer().serializeToString(paintRef.current);
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    setPaintUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [figures]);

  const ordered = useMemo(() => {
    if (!boxes) return [];
    return figures.filter((fig) => boxes[fig.id]).sort((a, b) => boxes[a.id].x - boxes[b.id].x);
  }, [figures, boxes]);

  const reached = STAGES.slice(1, STAGES.indexOf(stage) + 1);
  const overlayClass = ['panel__overlay', ...reached.map((name) => `is-${name}`), instant && 'is-instant']
    .filter(Boolean)
    .join(' ');

  const viewBox = `0 0 ${layout.width} ${layout.height}`;

  return (
    <>
      {paintUrl && (
        <img
          className={`panel panel--paint panel--frozen${paintLoaded ? ' is-loaded' : ''}`}
          style={{ objectPosition: layout.align.startsWith('xMidYMin') ? '50% 0' : '50% 50%' }}
          src={paintUrl}
          alt=""
          onLoad={() => setPaintLoaded(true)}
        />
      )}

      {!paintLoaded && (
        <svg
          ref={paintRef}
          className="panel panel--paint"
          xmlns="http://www.w3.org/2000/svg"
          width={layout.width}
          height={layout.height}
          viewBox={viewBox}
          preserveAspectRatio={layout.align}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter
              id="weathered"
              x="0"
              y="0"
              width="100%"
              height="100%"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="warp" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale="4"
                xChannelSelector="R"
                yChannelSelector="G"
                result="rough"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.28"
                numOctaves="3"
                seed="11"
                result="grain"
              />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.4 0 0 0 2.45"
                result="holes"
              />
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="2" result="fade" />
              <feColorMatrix
                in="fade"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.6 0 0 0 1.55"
                result="fadeMask"
              />
              <feComposite in="rough" in2="holes" operator="in" result="pitted" />
              <feComposite in="pitted" in2="fadeMask" operator="in" />
            </filter>
          </defs>
          <g filter="url(#weathered)">
            {figures.map((fig) => (
              <g key={fig.id} transform={transformFor(fig)} color={PIGMENTS[fig.pigment]}>
                <g
                  ref={(el) => {
                    shapeRefs.current[fig.id] = el;
                  }}
                >
                  <Silhouette shape={fig.shape} />
                  {fig.patches &&
                    SHAPES[fig.shape].patches.map((d, i) => <path key={i} d={d} fill={PIGMENTS.kaolin} />)}
                </g>
              </g>
            ))}
          </g>
        </svg>
      )}

      <div className="panel-shade" />

      <svg
        className="panel panel--overlay"
        viewBox={viewBox}
        preserveAspectRatio={layout.align}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="seg-mask" x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="grown" />
            <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
            <feFlood floodColor={SIGNAL} result="edgeColor" />
            <feComposite in="edgeColor" in2="ring" operator="in" result="edge" />
            <feFlood floodColor={SIGNAL} floodOpacity="0.36" />
            <feComposite in2="SourceAlpha" operator="in" result="fill" />
            <feMerge>
              <feMergeNode in="fill" />
              <feMergeNode in="edge" />
            </feMerge>
          </filter>
          <linearGradient id="scan-trail" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={SIGNAL} stopOpacity="0" />
            <stop offset="1" stopColor={SIGNAL} stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <g className={overlayClass}>
          <g className="scan" style={{ '--travel': `${layout.width + 220}px`, '--scan-ms': `${SCAN_MS}ms` }}>
            <rect x="-200" y="0" width="200" height={layout.height} fill="url(#scan-trail)" />
            <rect x="-1.5" y="0" width="1.5" height={layout.height} className="scan__line" />
          </g>
          {boxes &&
            ordered.map((fig, i) => <Detection key={fig.id} fig={fig} box={boxes[fig.id]} order={i} />)}
        </g>
      </svg>
    </>
  );
}
