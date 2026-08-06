import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';

const sectionIds = ['top', 'about', 'skills', 'experience', 'projects', 'contact'];

function App() {
  const active = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-100">
      <Nav active={active} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
