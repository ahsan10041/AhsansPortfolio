import { useCallback, useEffect, useRef, useState } from 'react';
import RockPanel, { SCAN_MS } from './RockPanel';
import useMediaQuery from '../../hooks/useMediaQuery';
import { DownloadIcon } from '../icons';
import { profile } from '../../data/portfolio';
import './hero.css';

const START_MS = 500;
const TIMELINE = [
  ['detect', START_MS],
  ['classify', START_MS + SCAN_MS + 300],
  ['segment', START_MS + SCAN_MS + 1250],
  ['done', START_MS + SCAN_MS + 2400]
];

const STEPS = [
  { stage: 'detect', name: 'Detect', model: 'YOLO11l, class-agnostic' },
  { stage: 'classify', name: 'Classify', model: 'DINOv2 ViT-L' },
  { stage: 'segment', name: 'Segment', model: 'SAM 2.1, box-prompted' }
];

const ORDER = ['idle', 'detect', 'classify', 'segment', 'done'];

function stepState(step, stage) {
  const at = ORDER.indexOf(stage);
  const own = ORDER.indexOf(step.stage);
  if (at > own) return 'complete';
  if (at === own) return 'active';
  return 'pending';
}

export default function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const portrait = useMediaQuery('(max-aspect-ratio: 1/1)');
  const [stage, setStage] = useState(reducedMotion ? 'done' : 'idle');
  const [run, setRun] = useState(0);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    clearTimers();
    if (reducedMotion) {
      setStage('done');
      return clearTimers;
    }
    setStage('idle');
    timers.current = TIMELINE.map(([name, at]) => setTimeout(() => setStage(name), at));
    return clearTimers;
  }, [run, reducedMotion, portrait]);

  const replay = useCallback(() => {
    setStage('idle');
    setRun((n) => n + 1);
  }, []);

  return (
    <header id="top" className="hero">
      <div className="hero__stone" />
      <RockPanel
        key={`${portrait ? 'portrait' : 'landscape'}-${run}`}
        layoutName={portrait ? 'portrait' : 'landscape'}
        stage={stage}
        instant={reducedMotion}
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
              className="button button--light"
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

      <div className="hero__pipeline">
        <ol className="steps" aria-label="Thesis pipeline">
          {STEPS.map((step, i) => (
            <li key={step.stage} className={`step step--${stepState(step, stage)}`}>
              <span className="step__num">{i + 1}</span>
              <span className="step__name">{step.name}</span>
              <span className="step__model">{step.model}</span>
            </li>
          ))}
        </ol>
        <p className="hero__caption">
          My thesis pipeline, sketched on a drawn rock-art panel.
          {!reducedMotion && (
            <>
              {' '}
              <button type="button" className="hero__replay" onClick={replay} disabled={stage !== 'done'}>
                Run it again
              </button>
            </>
          )}
        </p>
      </div>
    </header>
  );
}
