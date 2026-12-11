import { useRef, useState } from 'react';
import LossLandscape, { RUN_COLORS } from './LossLandscape';
import { OPTIMIZERS } from './landscape';
import useMediaQuery from '../../hooks/useMediaQuery';
import { DownloadIcon } from '../icons';
import { profile } from '../../data/portfolio';
import './hero.css';

function runStatus(run) {
  if (!run.done) return 'descending';
  return run.global ? 'global minimum' : 'local minimum';
}

export default function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const portrait = useMediaQuery('(max-aspect-ratio: 17/20)');
  const [optimizer, setOptimizer] = useState('adam');
  const [runs, setRuns] = useState([]);
  const mapRef = useRef(null);

  return (
    <header id="top" className="hero">
      <LossLandscape
        ref={mapRef}
        kind={portrait ? 'portrait' : 'landscape'}
        optimizer={optimizer}
        instant={reducedMotion}
        onRuns={setRuns}
      />

      <nav className="hero__nav" aria-label="Sections">
        <a className="hero__home" href="#top">
          {profile.name}
        </a>
        <ul>
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title">
          {profile.name}
        </h1>
        <p className="hero__lead">{profile.headline}</p>
        <p className="hero__sub">{profile.intro}</p>
        <div className="hero__actions">
          {profile.resumes.map((resume) => (
            <a
              key={resume.path}
              className="button button--dark"
              href={resume.path}
              download={resume.fileName}
            >
              <DownloadIcon />
              {resume.label}
            </a>
          ))}
          <a className="hero__work-link" href="#work">
            See my work
          </a>
        </div>
      </div>

      <section className="lab" aria-label="Gradient descent demo">
        <p className="lab__hint">Click or tap the map to run gradient descent with</p>
        <div className="lab__opts" role="group" aria-label="Optimizer">
          {Object.entries(OPTIMIZERS).map(([key, o]) => (
            <button
              key={key}
              type="button"
              className="lab__opt"
              aria-pressed={optimizer === key}
              style={{ '--run': RUN_COLORS[key] }}
              onClick={() => setOptimizer(key)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <ol className="lab__runs">
          {runs.map((run) => (
            <li key={run.id} className="lab__run" style={{ '--run': RUN_COLORS[run.opt] }}>
              <span className="lab__swatch" />
              <span className="lab__name">{OPTIMIZERS[run.opt].label}</span>
              <span className="lab__num">step {run.step}</span>
              <span className="lab__num">loss {run.loss.toFixed(3)}</span>
              <span className="lab__status">{runStatus(run)}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="lab__random" onClick={() => mapRef.current?.randomRun(optimizer)}>
          Start from a random point
        </button>
      </section>
    </header>
  );
}
