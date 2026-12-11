import { useCallback, useEffect, useRef, useState } from 'react';
import RockPanel, { SCAN_MS, STAGES } from './RockPanel';
import useMediaQuery from '../../hooks/useMediaQuery';
import { thesis } from '../../data/portfolio';
import './plate.css';

const START_MS = 300;
const TIMELINE = [
  ['detect', START_MS],
  ['classify', START_MS + SCAN_MS + 300],
  ['segment', START_MS + SCAN_MS + 1250],
  ['done', START_MS + SCAN_MS + 2400]
];

function stageState(name, current) {
  const at = STAGES.indexOf(current);
  const own = STAGES.indexOf(name);
  if (at > own) return 'complete';
  if (at === own) return 'active';
  return 'pending';
}

export default function Thesis() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const narrow = useMediaQuery('(max-width: 720px)');
  const layoutName = narrow ? 'portrait' : 'landscape';
  const frameRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    const frame = frameRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    if (reducedMotion) {
      setStage('done');
      return undefined;
    }
    setStage('idle');
    const timers = TIMELINE.map(([name, at]) => setTimeout(() => setStage(name), at));
    return () => timers.forEach(clearTimeout);
  }, [visible, run, reducedMotion, layoutName]);

  const replay = useCallback(() => {
    setStage('idle');
    setRun((n) => n + 1);
  }, []);

  return (
    <article className="thesis" aria-labelledby="thesis-title">
      <figure className="plate">
        <div ref={frameRef} className="plate__frame">
          <RockPanel
            key={`${layoutName}-${run}`}
            layoutName={layoutName}
            stage={stage}
            instant={reducedMotion}
          />
        </div>
        <figcaption className="plate__caption">
          <span>
            The thesis pipeline, sketched on a drawn rock-art panel. The figures are illustrations, not
            dataset images.
          </span>
          {!reducedMotion && (
            <button type="button" className="plate__replay" onClick={replay} disabled={stage !== 'done'}>
              Run it again
            </button>
          )}
        </figcaption>
      </figure>

      <div className="thesis__body grid">
        <div className="thesis__text">
          <p className="thesis__context">{thesis.context}</p>
          <h3 id="thesis-title" className="thesis__title">
            {thesis.title}
          </h3>
          <p>{thesis.summary}</p>
          <p>{thesis.approach}</p>
          <ul className="tech-list" aria-label="Tools">
            {thesis.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="thesis__side">
          <ol className="stages">
            {thesis.stages.map((item, i) => (
              <li key={item.name} className={`stage stage--${stageState(item.key, stage)}`}>
                <span className="stage__num">{i + 1}</span>
                <div>
                  <p className="stage__name">
                    {item.name} <span className="stage__model">{item.model}</span>
                  </p>
                  <p className="stage__detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="dataset" aria-label="Dataset">
            {thesis.dataset.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
