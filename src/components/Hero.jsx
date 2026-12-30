import { useEffect, useRef } from 'react';
import './Hero.css';

function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const section = sectionRef.current;
    if (!section) return;
    let rafId;
    const onMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;
        section.style.setProperty('--parallax-x', `${cx * 22}px`);
        section.style.setProperty('--parallax-y', `${cy * 12}px`);
        section.style.setProperty('--parallax-ry', `${cy * 1.5}deg`);
      });
    };
    section.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      section.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="df-hero" aria-label="Introduction">
      {/* 3D Perspective Grid Background (DesignFast signature style) */}
      <div className="df-hero__grid-wrapper" aria-hidden="true">
        <div className="df-hero__glow-primary" />
        <div className="df-hero__glow-secondary" />
        <div className="df-hero__grid-plane" />
      </div>

      <div className="container df-hero__container">
        {/* Top Centered Header */}
        <div className="df-hero__header">
          <h1 className="df-hero__title">
            Mohammed Shafiullah
            <span className="df-hero__role">
              Full Stack Developer
            </span>
          </h1>

          <p className="df-hero__desc">
            Final-year B.Sc. Artificial Intelligence student with hands-on experience building web applications,
            computer vision systems, and AI desktop assistants. Seeking opportunities in full-stack development.
          </p>

          <div className="df-hero__actions">
            <a href="#projects" className="btn-pill-white">
              Explore Projects <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator pointing to the next section */}
      <a href="#focus" className="df-hero__scroll-indicator" aria-label="Scroll to explore">
        <span>Scroll to explore</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
    </section>
  );
}

export default Hero;
