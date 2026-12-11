import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { CopyIcon, DownloadIcon } from './icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <h2 id="contact-title" className="contact__title">
          Let's build something together
        </h2>
        <p className="contact__lead">
          I'm open to AI/ML and software engineering roles. Email is the quickest way to reach me.
        </p>

        <div className="contact__email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="button button--ghost" onClick={copyEmail}>
            <CopyIcon />
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <span className="visually-hidden" aria-live="polite">
            {copied ? 'Email address copied' : ''}
          </span>
        </div>

        <dl className="contact__links">
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/ahsanq41
              </a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                github.com/ahsan10041
              </a>
            </dd>
          </div>
          <div>
            <dt>Resume</dt>
            <dd className="contact__cvs">
              {profile.resumes.map((resume) => (
                <a key={resume.path} href={resume.path} download={resume.fileName}>
                  <DownloadIcon />
                  {resume.longLabel}
                </a>
              ))}
            </dd>
          </div>
        </dl>

        <footer className="contact__footer">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location}</p>
        </footer>
      </div>
    </section>
  );
}
