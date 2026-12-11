import { profile } from '../data/portfolio';

export default function About() {
  return (
    <section className="section about" aria-label="About">
      <div className="section__inner grid">
        <p className="about__bio">{profile.bio}</p>
        <dl className="about__facts">
          {profile.facts.map((fact) => (
            <div key={fact.term} className="about__fact">
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
