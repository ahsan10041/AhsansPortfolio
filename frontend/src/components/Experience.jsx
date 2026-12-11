import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="section__inner">
        <h2 id="experience-title" className="section__title">
          Experience
        </h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="entry grid">
              <p className="entry__period">
                <time dateTime={job.start}>{job.period}</time>
              </p>
              <div className="entry__main">
                <h3 className="entry__title">{job.role}</h3>
                <p className="entry__org">
                  <strong>{job.company}</strong>, {job.location}
                </p>
                <p className="entry__summary">{job.summary}</p>
                <ul className="entry__points">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="tech-list" aria-label="Tools">
                  {job.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
