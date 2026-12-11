import { useId, useState } from 'react';
import { projects, thesis } from '../data/portfolio';
import { PlusIcon } from './icons';

function Thesis() {
  return (
    <article className="thesis grid" aria-labelledby="thesis-title">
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
          {thesis.stages.map((stage, i) => (
            <li key={stage.name} className="stage">
              <span className="stage__num">{i + 1}</span>
              <div>
                <p className="stage__name">
                  {stage.name} <span className="stage__model">{stage.model}</span>
                </p>
                <p className="stage__detail">{stage.detail}</p>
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
    </article>
  );
}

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
