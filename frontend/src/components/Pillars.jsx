import { pillars } from '../data/portfolio';
import useInView from '../hooks/useInView';
import useMediaQuery from '../hooks/useMediaQuery';
import { NetViz, SystemViz } from './viz';
import { trackSpotlight } from './spotlight';

const VIZ = { ml: NetViz, swe: SystemViz };

export default function Pillars() {
  const [ref, { seen, visible }] = useInView({ threshold: 0.15 });
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <section
      ref={ref}
      id="about"
      className={`section pillars${seen ? ' is-in' : ''}`}
      aria-labelledby="pillars-title"
    >
      <div className="section__inner">
        <h2 id="pillars-title" className="section__title reveal">
          What I do
        </h2>
        <div className="pillars__grid">
          {pillars.map((pillar, i) => {
            const Viz = VIZ[pillar.id];
            return (
              <article
                key={pillar.id}
                className="pillar glow-card reveal"
                style={{ '--i': i + 1 }}
                onPointerMove={trackSpotlight}
                aria-labelledby={`pillar-${pillar.id}`}
              >
                <div className="pillar__viz">
                  <Viz running={visible && !reducedMotion} />
                </div>
                <div className="pillar__body">
                  <h3 id={`pillar-${pillar.id}`} className="pillar__title">
                    {pillar.title}
                  </h3>
                  <p className="pillar__lead">{pillar.lead}</p>
                  <ul className="pillar__points">
                    {pillar.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="chips" aria-label="Tools">
                    {pillar.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
