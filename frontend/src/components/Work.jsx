import { useId, useState } from 'react';
import { projects } from '../data/portfolio';
import Thesis from './thesis/Thesis';
import { PlusIcon } from './icons';

function ProjectRow({ project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li className={`project${open ? ' is-open' : ''}`}>
      <h3 className="project__heading">
        <button
          type="button"
          className="project__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="project__title">{project.title}</span>
          <span className="project__area">{project.area}</span>
          <span className="project__headline">{project.headline}</span>
          <PlusIcon className="project__icon" />
        </button>
      </h3>
      <div id={panelId} className="project__panel" hidden={!open}>
        <div className="project__body grid">
          <p className="project__summary">{project.summary}</p>
          <div className="project__col">
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className="project__col project__col--wide">
            <h4>Approach</h4>
            <p>{project.approach}</p>
          </div>
          <div className="project__col">
            <h4>Results</h4>
            <ul className="project__results">
              {project.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <ul className="tech-list project__tech" aria-label="Tools">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section__inner">
        <h2 id="work-title" className="section__title">
          Selected work
        </h2>
        <Thesis />
        <h3 className="work__more">More projects</h3>
        <ul className="projects">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
