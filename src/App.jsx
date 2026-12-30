import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FocusAreas from './components/FocusAreas.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const handlers = new Map();
    document.querySelectorAll('.df-card').forEach((card) => {
      let rafId;
      const onMove = (e) => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
          card.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
        });
      };
      card.addEventListener('mousemove', onMove, { passive: true });
      handlers.set(card, { onMove, cancelRaf: () => cancelAnimationFrame(rafId) });
    });
    return () => {
      handlers.forEach(({ onMove, cancelRaf }, card) => {
        card.removeEventListener('mousemove', onMove);
        cancelRaf();
      });
    };
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <FocusAreas />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
