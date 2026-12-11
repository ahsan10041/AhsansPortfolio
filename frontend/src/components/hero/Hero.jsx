import { useState } from 'react';
import NeuralForm from './NeuralForm';
import useMediaQuery from '../../hooks/useMediaQuery';
import { DownloadIcon } from '../icons';
import { profile } from '../../data/portfolio';
import './hero.css';

export default function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const stacked = useMediaQuery('(max-width: 900px), (max-aspect-ratio: 1/1)');
  const [phase, setPhase] = useState('brain');

  return (
    <header id="top" className="hero">
      <div className="hero__glow" />
      <NeuralForm layout={stacked ? 'stacked' : 'split'} still={reducedMotion} onPhase={setPhase} />

      <p className="hero__caption" aria-hidden="true">
        <span className={phase === 'brain' ? 'is-on' : ''}>Machine learning</span>
        <span className={phase === 'code' ? 'is-on' : ''}>Software engineering</span>
      </p>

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
        <p className="hero__intro">
          {profile.name}, {profile.role} in {profile.city}
        </p>
        <h1 className="hero__title">{profile.headline}</h1>
        <p className="hero__sub">{profile.intro}</p>
        <div className="hero__actions">
          {profile.resumes.map((resume, i) => (
            <a
              key={resume.path}
              className={`button ${i === 0 ? 'button--primary' : 'button--ghost'}`}
              href={resume.path}
              download={resume.fileName}
            >
              <DownloadIcon />
              {resume.label}
            </a>
          ))}
          <a className="hero__work-link" href="#work">
            View projects
          </a>
        </div>
      </div>
    </header>
  );
}
