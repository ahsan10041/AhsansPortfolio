import { education } from '../data/portfolio';
import useInView from '../hooks/useInView';
import { trackSpotlight } from './spotlight';

export default function Education() {
  const [ref, { seen }] = useInView({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="education"
      className={`section${seen ? ' is-in' : ''}`}
      aria-labelledby="education-title"
    >
      <div className="section__inner">
        <h2 id="education-title" className="section__title reveal">
          Education
        </h2>
        <ul className="degrees">
          {education.map((item, i) => (
            <li
              key={item.degree}
              className="degree glow-card reveal"
              style={{ '--i': i + 1 }}
              onPointerMove={trackSpotlight}
            >
              <p className="degree__period">{item.period}</p>
              <h3 className="degree__name">{item.degree}</h3>
              <p className="degree__school">{item.institution}</p>
              <p className="degree__note">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
