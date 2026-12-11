import Hero from './components/hero/Hero';
import Highlights from './components/Highlights';
import About from './components/About';
import Work from './components/Work';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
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
        <Highlights />
        <About />
        <Work />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
