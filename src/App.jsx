import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Tools from './components/Tools';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Active section scroll observer
  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'portfolio', 'process', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF' }}>
      {/* Sticky Header Navbar */}
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* Main Sections Stream */}
      <main style={{ flexGrow: 1 }}>
        {/* HERO SECTION */}
        <Hero scrollToSection={scrollToSection} />

        {/* ABOUT SECTION */}
        <About />

        {/* STATS SECTION */}
        <Stats />

        {/* SERVICES SECTION */}
        <Services scrollToSection={scrollToSection} />

        {/* PORTFOLIO SECTION */}
        <Portfolio onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* PROCESS SECTION */}
        <Process />

        {/* TOOLS SECTION */}
        <Tools />

        {/* WHY WORK WITH ME */}
        <WhyWorkWithMe />

        {/* CONTACT SECTION */}
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer scrollToSection={scrollToSection} />

      {/* Project Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
