import { useState } from "react";
import Lottie from "lottie-react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  GithubIcon,
  Mail,
  Menu,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import codingAnimation from "./assets/coding.json";
import { experience, highlights, languages, profile, projects, skills } from "./data";

const navItems = ["About", "Skills", "Projects", "Experience", "Contact"];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-topline">
          <a
            className="brand"
            href="#home"
            aria-label="Go to home"
            onClick={() => setIsMenuOpen(false)}
          >
            HT
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <nav
          aria-label="Primary navigation"
          className={isMenuOpen ? "nav-open" : ""}
        >
          {navItems.map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              Full Stack Developer focused on web apps, automation, and practical
              business tools
            </p>
            <h1>
              Hi, I'm <span>{profile.name}</span>.
            </h1>
            <h2>{profile.role}</h2>
            <p className="stack-line">{profile.stack}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <a className="primary-action" href="#projects">
                View Projects
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a className="secondary-action" href={profile.resume} target="_blank">
                Resume
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Animated coding illustration">
            <div className="animation-panel">
              <Lottie animationData={codingAnimation} loop autoplay />
            </div>
            <div className="status-strip">
              <span>Full stack apps</span>
              <span>Python automation</span>
              <span>Business tools</span>
            </div>
          </div>
        </section>

        <section className="section two-column" id="about">
          <div>
            <p className="section-kicker">About</p>
            <h2>Full stack development with an IT support mindset.</h2>
          </div>
          <div className="about-text">
            <p>
              I am a Full Stack Developer based in Bydgoszcz, focused on building
              responsive web applications, useful automation, and practical business
              tools. I enjoy turning everyday business tasks into clearer, faster
              workflows.
            </p>
            <div className="highlight-grid">
              {highlights.map((item) => (
                <div className="highlight-card" key={item}>
                  {item}
                </div>
              ))}
            </div>
            <div className="language-row">
              {languages.map((language) => (
                <span key={language}>{language}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="section-kicker">Skills</p>
            <h2>Skills and tools I use.</h2>
          </div>
          <div className="skill-marquee" aria-label="Technical skills">
            <div className="skill-track">
              {[...skills, ...skills].map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <a
                    className="skill-card"
                    href={skill.projectUrl || "#projects"}
                    key={`${skill.name}-${index}`}
                    target={skill.projectUrl ? "_blank" : undefined}
                    rel={skill.projectUrl ? "noreferrer" : undefined}
                    aria-label={`${skill.name} project link`}
                  >
                    <Icon size={32} aria-hidden="true" />
                    <span>{skill.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="section-kicker">Projects</p>
            <h2>Selected work and project directions.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a
                className={`project-card ${project.accent}`}
                href={project.githubUrl}
                key={project.title}
                target={project.githubUrl === "#" ? undefined : "_blank"}
                rel={project.githubUrl === "#" ? undefined : "noreferrer"}
                aria-label={`${project.title} GitHub repository`}
              >
                <div className="project-art">
                  <span>{project.type}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-link-row">
                    <GithubIcon size={18} aria-hidden="true" />
                    <span>GitHub</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <p className="section-kicker">Experience</p>
            <h2>Recent hands-on work.</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={`${item.company}-${item.role}`}>
                <div>
                  <p className="period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="company">
                    {item.company} - {item.location}
                  </p>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-copy">
            <p className="section-kicker">Contact</p>
            <h2>Let's build something useful.</h2>
            <p>
              I am open to full stack development, IT support, and automation
              opportunities where I can grow and contribute from day one.
            </p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <Mail size={20} aria-hidden="true" />
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <Phone size={20} aria-hidden="true" />
                {profile.phone}
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={20} aria-hidden="true" />
                GitHub
              </a>
              <span>
                <MapPin size={20} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}

export default App;
