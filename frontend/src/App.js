import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import SkillsHero from './components/sections/SkillsHero';
import Education3D from './components/sections/Education3D';
import Projects3D from './components/sections/Projects3D';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#08080C]">
        <Header />
        <main>
          <Hero />
          <SkillsHero />
          <Education3D />
          <Projects3D />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
