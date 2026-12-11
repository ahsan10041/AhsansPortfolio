import { awards, education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="section__inner">
        <h2 id="education-title" className="section__title">
          Education
        </h2>
        <ol className="timeline">
          {education.map((item) => (
            <li key={item.degree} className="entry grid">
              <p className="entry__period">{item.period}</p>
              <div className="entry__main">
                <h3 className="entry__title">{item.degree}</h3>
                <p className="entry__org">
                  <strong>{item.institution}</strong>
                </p>
                <p className="entry__summary">{item.grade}</p>
                <p className="entry__courses">
                  <span className="visually-hidden">Courses: </span>
                  {item.courses.join(', ')}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="awards grid">
          <h3 className="awards__title">Awards</h3>
          <ul className="awards__list">
            {awards.map((award) => (
              <li key={award.title}>
                <strong>{award.title}</strong>
                <span>{award.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
