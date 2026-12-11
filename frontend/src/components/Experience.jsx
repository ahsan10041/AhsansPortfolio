import { useEffect, useRef } from 'react';
import { experience } from '../data/portfolio';
import useInView from '../hooks/useInView';

// The rail on the left fills as the section scrolls past; each role lights up when the fill reaches it.
function useScrollProgress(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
      el.style.setProperty('--progress', progress.toFixed(4));
      el.querySelectorAll('.job').forEach((job) => {
        const top = job.getBoundingClientRect().top;
        job.classList.toggle('is-reached', top < anchor);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);
}

export default function Experience() {
  const [headRef, head] = useInView();
  const listRef = useRef(null);
  useScrollProgress(listRef);

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="section__inner">
        <h2
          ref={headRef}
          id="experience-title"
          className={`section__title reveal${head.seen ? ' is-in' : ''}`}
        >
          Experience
        </h2>
        <ol ref={listRef} className="jobs">
          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="job">
              <span className="job__dot" aria-hidden="true" />
              <p className="job__period">
                <time dateTime={job.start}>{job.period}</time>
              </p>
              <div className="job__main">
                <h3 className="job__role">{job.role}</h3>
                <p className="job__org">
                  <strong>{job.company}</strong>, {job.location}
                </p>
                <ul className="job__points">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Tools">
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
