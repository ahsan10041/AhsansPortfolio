import { useId, useState } from 'react';
import { projects } from '../data/portfolio';
import useInView from '../hooks/useInView';
import Thesis from './thesis/Thesis';
import ProjectArt from './ProjectArt';
import { PlusIcon } from './icons';
import { trackSpotlight } from './spotlight';

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li
      className={`card glow-card reveal${open ? ' is-open' : ''}`}
      style={{ '--i': index }}
      onPointerMove={trackSpotlight}
    >
      <div className="card__art">
        <ProjectArt id={project.id} />
      </div>
      <div className="card__body">
        <p className="card__meta">
          <span>{project.area}</span>
          {project.headline && <span className="card__headline">{project.headline}</span>}
        </p>
        <h3 className="card__title">{project.title}</h3>
        <p className="card__summary">{project.summary}</p>
        <button
          type="button"
          className="card__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Hide details' : 'How it works'}
          <PlusIcon className="card__icon" />
        </button>
        <div id={panelId} className="card__details" hidden={!open}>
          <h4>Problem</h4>
          <p>{project.problem}</p>
          <h4>Approach</h4>
          <p>{project.approach}</p>
          <h4>Results</h4>
          <ul className="card__results">
            {project.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <ul className="chips" aria-label="Tools">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Work() {
  const [headRef, head] = useInView();
  const [gridRef, grid] = useInView({ threshold: 0.1 });

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section__inner">
        <h2 ref={headRef} id="work-title" className={`section__title reveal${head.seen ? ' is-in' : ''}`}>
          Selected work
        </h2>
        <Thesis />
        <h3 className="work__more">More projects</h3>
        <ul ref={gridRef} className={`cards${grid.seen ? ' is-in' : ''}${grid.visible ? ' is-live' : ''}`}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
