import { useScrollReveal } from '../hooks/useScrollReveal.js';
import './Skills.css';

const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    desc: 'Core languages for systems scripts, data processing, and application logic.',
    skills: ['Python', 'JavaScript'],
  },
  {
    category: 'Frontend Development',
    desc: 'Creating responsive, accessible, component-driven user interfaces.',
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    category: 'Backend Development',
    desc: 'Server runtimes, HTTP routing, and backend application business logic.',
    skills: ['Node.js', 'Flask'],
  },
  {
    category: 'Database Systems',
    desc: 'Relational data modeling, table schemas, and structured query operations.',
    skills: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite'],
  },
  {
    category: 'Development Tooling',
    desc: 'Version tracking, branch workflows, and remote repository hosting.',
    skills: ['Git', 'GitHub'],
  },
  {
    category: 'Deployment & DevOps',
    desc: 'Automated CI/CD pipelines, containerized environments, and Linux system management.',
    skills: ['CI/CD', 'Docker', 'Linux'],
  },
  {
    category: 'Applied AI',
    desc: 'Practical AI integration across voice, vision, and agent-driven automation in software projects.',
    skills: ['LLM API Integration', 'OpenCV', 'Speech Recognition', 'Speech Synthesis', 'AI Agent Development'],
  },
];

function Skills() {
  const [sectionRef, vis] = useScrollReveal();

  return (
    <section id="skills" className="section df-skills" aria-label="Technical Skills">
      <div ref={sectionRef} className="container">
        {/* Section Header */}
        <div className={`df-skills__header reveal${vis ? ' reveal--visible' : ''}`}>
          <div className="section-badge">
            <span className="section-badge__dot" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Tools, libraries, and languages I actively use to engineer software projects
            and develop full-stack capabilities.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="df-skills__grid">
          {SKILL_GROUPS.map((group, i) => (
            <div
              className={`df-card df-skills__card reveal${vis ? ` reveal--visible reveal--d${Math.min(i + 1, 6)}` : ''}`}
              key={group.category}
            >
              <div className="df-skills__card-top">
                <span className="df-skills__dot" aria-hidden="true" />
                <h3 className="df-skills__category">{group.category}</h3>
              </div>

              <p className="df-skills__desc">{group.desc}</p>

              <div className="df-skills__tags">
                {group.skills.map((skill) => (
                  <span className="df-skills__tag" key={`${group.category}-${skill}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
