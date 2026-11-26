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
    <div className="min-h-screen bg-paper text-ink overflow-x-hidden">
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
