import { useState, useEffect, useRef } from 'react';
import { IconMenu, IconClose } from './Icons.jsx';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Focus', href: '#focus' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = ['contact', 'education', 'projects', 'skills', 'about', 'focus', 'home'];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((s) => sectionObserver.observe(s));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Smooth scroll for anchor clicks without forcing global scroll-behavior: smooth
    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const id = anchor.getAttribute('href');
        if (id && id.length > 1) {
          const target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState(null, '', id);
          }
        }
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', updateProgress);
      document.removeEventListener('click', onAnchorClick);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';

      // Focus the close button when drawer opens
      const focusTimer = setTimeout(() => {
        const closeBtn = drawerRef.current?.querySelector('.df-nav__drawer-close');
        if (closeBtn) closeBtn.focus();
      }, 0);

      const onKey = (e) => {
        if (e.key === 'Escape') {
          setMobileOpen(false);
          return;
        }

        // Focus trap within the drawer
        if (e.key === 'Tab' && drawerRef.current) {
          const focusable = drawerRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', onKey);
      return () => {
        clearTimeout(focusTimer);
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.body.style.overflow = '';
      if (toggleRef.current) toggleRef.current.focus();
    }
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <header className={`df-nav-wrapper ${scrolled ? 'df-nav-wrapper--scrolled' : ''}`}>
      <div
        className="df-nav__progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className="container df-nav-container">
        <nav className="df-nav" aria-label="Main Navigation">
          {/* Logo / Name */}
          <a href="#home" className="df-nav__logo" aria-label="Portfolio Home">
            <span className="df-nav__logo-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </span>
            <span className="df-nav__logo-text">Portfolio</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="df-nav__links">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  className={`df-nav__link${activeSection === id ? ' df-nav__link--active' : ''}`}
                >
                  {label}
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="df-nav__actions">
            <a href="#contact" className="btn-pill-white df-nav__cta">
              Let&rsquo;s talk
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="df-nav__toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && <div className="df-nav__scrim" onClick={close} />}
      <div
        ref={drawerRef}
        className={`df-nav__drawer ${mobileOpen ? 'df-nav__drawer--open' : ''}`}
        role="dialog"
        aria-modal={mobileOpen ? 'true' : undefined}
        aria-label="Navigation menu"
        inert={!mobileOpen}
      >
        <div className="df-nav__drawer-header">
          <span className="df-nav__logo-text">Portfolio</span>
          <button type="button" onClick={close} className="df-nav__drawer-close" aria-label="Close menu">
            <IconClose size={20} />
          </button>
        </div>
        <div className="df-nav__drawer-links">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className="df-nav__drawer-link" onClick={close}>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn-pill-white df-nav__drawer-btn" onClick={close}>
            Let&rsquo;s talk
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
