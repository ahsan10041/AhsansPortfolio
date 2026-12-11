import { profile, stack } from '../data/portfolio';

export default function Highlights() {
  return (
    <section className="highlights" aria-label="At a glance">
      <dl className="stats">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="stat">
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="marquee">
        <p className="visually-hidden">Main technologies: {stack.join(', ')}</p>
        <div className="marquee__track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee__list">
              {stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
