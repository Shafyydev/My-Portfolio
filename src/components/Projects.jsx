import { useState } from 'react';
import { IconGitHub, IconExternalLink } from './Icons.jsx';
import Lightbox from './Lightbox.jsx';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import './Projects.css';

const PROJECTS = [
  {
    title: 'TARS — AI Desktop Assistant',
    category: 'AI Desktop Application',
    image: 'tars-preview.png',
    webpImage: 'tars-preview.webp',
    imageWidth: 1918,
    imageHeight: 1198,
    imageAlt: 'TARS AI Desktop Assistant — offline dashboard preview featuring a 3D holographic interface, system telemetry and voice command controls.',
    description:
      'A Python desktop assistant integrating large language model APIs with speech recognition and synthesis for natural voice interaction. Designed to perceive the screen via computer vision and act on the desktop through computer-use automation.',
    features: [
      'Integrated large language model APIs for natural language understanding and response generation',
      'Implemented speech recognition pipeline for real-time voice command capture',
      'Implemented speech synthesis for natural-sounding spoken output',
      'Experimented with visual perception using computer vision for screen-aware context',
      'Investigated real-time computer-use automation to execute desktop actions on command',
      'Explored agent architecture patterns, response latency, and system reliability under load',
    ],
    technologies: ['Python', 'LLM APIs', 'Speech Recognition', 'Speech Synthesis', 'Computer Vision', 'Computer-use Automation'],
    repoUrl: 'https://github.com/Shafyydev/TARS-AI-Desktop-Assistant',
    isPrivate: true,
  },
  {
    title: 'Facial Recognition Attendance System',
    category: 'Desktop Computer Vision Application',
    image: 'attendance-preview.png',
    webpImage: 'attendance-preview.webp',
    imageWidth: 1893,
    imageHeight: 1159,
    imageAlt: 'Facial Recognition Attendance System — dashboard featuring attendance statistics, camera preview and attendance records.',
    description:
      'A desktop attendance application combining computer vision face detection with an embedded web dashboard. It registers students via live webcam capture, matches enrolled facial features in real-time, and logs verified attendance records in a local SQLite database.',
    features: [
      'Live camera feed with real-time OpenCV facial landmark detection',
      'Student enrollment workflow with multi-angle face sample acquisition',
      'Multi-frame confirmation threshold to prevent accidental triggers',
      'Local SQLite persistence for enrolled students and timestamped logs',
      'Embedded Flask dashboard rendered inside a native pywebview desktop window',
      'Attendance log explorer with CSV export and printable summary tables',
    ],
    technologies: ['Python', 'Flask', 'OpenCV', 'SQLite', 'pywebview'],
    repoUrl: 'https://github.com/Shafyydev/face-recognition-attendance-system',
    isPrivate: true,
  },
];

function Projects() {
  const [lightbox, setLightbox] = useState(null);
  const [sectionRef, vis] = useScrollReveal();

  return (
    <section id="projects" className="section df-projects" aria-label="Featured Projects">
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          webpSrc={lightbox.webpSrc}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
      <div ref={sectionRef} className="container">
        {/* Section Header */}
        <div className={`df-projects__header reveal${vis ? ' reveal--visible' : ''}`}>
          <div className="section-badge">
            <span className="section-badge__dot" />
            <span>Case Studies</span>
          </div>
          <h2 className="section-title">
            Featured Projects
          </h2>
          <p className="section-subtitle">
            Software systems built from scratch to solve concrete challenges and explore
            full-stack development, applied AI, and computer vision.
          </p>
        </div>

        {/* Project Cards List */}
        <div className="df-projects__list">
          {PROJECTS.map((project, i) => (
            <article
              className={`df-card df-project-card reveal${vis ? ` reveal--visible reveal--d${i + 1}` : ''}`}
              key={project.title}
            >
              {/* Media Preview */}
              <div className="df-project-card__media">
                <button
                  type="button"
                  className="df-project-card__media-btn"
                  aria-label={`View ${project.title} screenshot`}
                  onClick={() =>
                    setLightbox({
                      src: `${import.meta.env.BASE_URL}${project.image}`,
                      webpSrc: `${import.meta.env.BASE_URL}${project.webpImage}`,
                      alt: project.imageAlt,
                    })
                  }
                >
                  <picture>
                    <source
                      srcSet={`${import.meta.env.BASE_URL}${project.webpImage}`}
                      type="image/webp"
                    />
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image}`}
                      alt={project.imageAlt}
                      className="df-project-card__img"
                      loading="lazy"
                      width={project.imageWidth}
                      height={project.imageHeight}
                    />
                  </picture>
                  <span className="df-project-card__zoom-hint" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                  </span>
                </button>
              </div>

              {/* Content */}
              <div className="df-project-card__content">
                <span className="df-project-card__category">{project.category}</span>
                <h3 className="df-project-card__title">{project.title}</h3>
                <p className="df-project-card__desc">{project.description}</p>

                {/* Features */}
                <div className="df-project-card__features">
                  <span className="df-project-card__features-title">Key Architectural Features:</span>
                  <ul className="df-project-card__features-list">
                    {project.features.map((feat) => (
                      <li key={feat} className="df-project-card__feature-item">
                        <span className="df-project-card__bullet" aria-hidden="true">{'\u2022'}</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags & CTA */}
                <div className="df-project-card__footer">
                  <div className="df-project-card__tags">
                    {project.technologies.map((tech) => (
                      <span className="df-project-card__tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.isPrivate ? (
                    <div className="df-project-card__private-row">
                      <span className="df-project-card__private-label">
                        <IconGitHub size={15} />
                        <span>Private Repository</span>
                      </span>
                      <a
                        href={`mailto:shafyy.officials25@gmail.com?subject=Repository Access Request: ${encodeURIComponent(project.title)}`}
                        className="btn-pill-white df-project-card__btn"
                        aria-label={`Request access to ${project.title} repository`}
                      >
                        <span>Request Access</span>
                        <IconExternalLink size={14} />
                      </a>
                    </div>
                  ) : (
                    project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill-white df-project-card__btn"
                        aria-label={`View ${project.title} repository on GitHub`}
                      >
                        <IconGitHub size={18} />
                        <span>View Repository</span>
                        <IconExternalLink size={14} />
                      </a>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
