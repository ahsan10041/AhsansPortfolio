import Hero from './components/hero/Hero';
import Pillars from './components/Pillars';
import Work from './components/Work';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import './sections.css';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <Pillars />
        <Work />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
