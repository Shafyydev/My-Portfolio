import { useScrollReveal } from '../hooks/useScrollReveal.js';
import './About.css';

function About() {
  const [sectionRef, vis] = useScrollReveal();

  return (
    <section id="about" className="section df-about" aria-label="About Me">
      <div ref={sectionRef} className="container">
        {/* Section Header */}
        <div className={`df-about__header reveal${vis ? ' reveal--visible' : ''}`}>
          <div className="section-badge">
            <span className="section-badge__dot" />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Driven by AI foundations, engineering for the web.
          </h2>
          <p className="section-subtitle">
            A developer building real-world software, exploring full-stack engineering,
            and preparing for practical industry impact.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="df-about__grid">
          {/* Main Narrative Card */}
          <div className={`df-card df-about__narrative-card reveal${vis ? ' reveal--visible reveal--d1' : ''}`}>
            <h3 className="df-about__card-heading">Professional Background</h3>
            <p className="df-about__text">
              I am in my <strong>final year</strong> of a <strong>B.Sc. in Artificial Intelligence</strong> at{' '}
              <strong>St. Joseph&rsquo;s College of Arts and Science (Autonomous)</strong>, Cuddalore, expected to graduate in 2027.
              My program builds foundations in intelligent computing, algorithms, and systems design.
            </p>
            <p className="df-about__text">
              In practice, I focus on full-stack software development and applied AI. Projects include{' '}
              <strong>TARS</strong>, a Python desktop assistant with LLM API integration, speech recognition,
              speech synthesis, and experimental computer-use automation; and a facial recognition attendance
              system built with <strong>OpenCV</strong>, Flask, and SQLite. On the web side, I develop
              responsive interfaces with <strong>React.js</strong> and work across the stack with Node.js and Python backends.
            </p>
            <p className="df-about__text">
              My goal is to contribute to real production software through an internship, remote part-time role,
              or junior full-stack position ahead of graduating in 2027.
            </p>

            <div className="df-about__actions">
              <a href="#skills" className="btn-pill-white">
                View Technical Skills <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a href="#projects" className="btn-pill-dark">
                Explore Projects
              </a>
            </div>
          </div>

          {/* Profile Specs Card */}
          <div className={`df-card df-about__specs-card reveal${vis ? ' reveal--visible reveal--d2' : ''}`}>
            <h3 className="df-about__card-heading">Profile Specifications</h3>
            
            <div className="df-about__specs-list">
              <div className="df-about__spec-item">
                <span className="df-about__spec-label">Degree</span>
                <strong className="df-about__spec-value">B.Sc. Artificial Intelligence</strong>
              </div>
              <div className="df-about__spec-item">
                <span className="df-about__spec-label">Institution</span>
                <strong className="df-about__spec-value">
                  St. Joseph&rsquo;s College of Arts and Science (Autonomous)
                </strong>
              </div>
              <div className="df-about__spec-item">
                <span className="df-about__spec-label">Location</span>
                <strong className="df-about__spec-value">Cuddalore, Tamil Nadu, India</strong>
              </div>
              <div className="df-about__spec-item">
                <span className="df-about__spec-label">Tenure</span>
                <strong className="df-about__spec-value font-mono">2024 &mdash; 2027 (Undergraduate)</strong>
              </div>
              <div className="df-about__spec-item">
                <span className="df-about__spec-label">Seeking</span>
                <strong className="df-about__spec-value">Internship · Remote Part-time · Junior Roles</strong>
              </div>
            </div>

            <div className="df-about__status-box">
              <span className="df-about__status-dot" />
              <span>Open to Internships, Remote Roles &amp; Junior Positions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
