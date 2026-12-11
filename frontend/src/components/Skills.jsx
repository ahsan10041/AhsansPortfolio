import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="section__inner">
        <h2 id="skills-title" className="section__title">
          Skills
        </h2>
        <div className="skills">
          {skills.map((group) => (
            <div key={group.group} className="skills__group">
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
