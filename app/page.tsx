"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const projects = [
  {
    title: "VoxJobs",
    label: "Final Year Project · AI",
    stack: "STT · RAG · TTS · FastAPI",
    text: "Built a voice-driven AI job discovery system that lets users search and apply for jobs through natural voice commands.",
  },
  {
    title: "Whispering Hands",
    label: "Accessibility · AI",
    stack: "React · FastAPI · MediaPipe · OpenCV",
    text: "An AI-powered sign language translator with real-time gesture recognition, sign-to-text conversion, and speech output.",
  },
  {
    title: "Real Estate Marketplace",
    label: "Full stack platform",
    stack: "React · FastAPI · PostgreSQL",
    text: "A full-stack property platform featuring JWT authentication, role-based dashboards, and advanced property search.",
  },
  {
    title: "Event Booking Platform",
    label: "Microservices",
    stack: "Docker · Kubernetes · REST APIs",
    text: "Designed containerized booking microservices with REST APIs, orchestration, and scalable deployment.",
  },
  {
    title: "Console Booking Management System",
    label: "Java application",
    stack: "Java · OOP",
    text: "Implemented a multi-role reservation system supporting hotels, restaurants, cinemas, and rentals.",
  },
  {
    title: "AI-Powered TORCS Car Simulator",
    label: "Machine learning",
    stack: "Python · Neural Networks · TORCS",
    text: "Trained a self-driving controller on human driving data for real-time throttle, steering, and braking decisions.",
  },
];

const skillGroups = [
  { title: "Languages", items: ["C++", "Python", "Java", "JavaScript", "SQL", "HTML", "CSS", "Assembly"] },
  { title: "Frameworks & tools", items: ["React.js", "FastAPI", "Node.js", "Axios", "Git", "GitHub Actions", "Jira", "Scrum", "n8n"] },
  { title: "Cloud & DevOps", items: ["Docker", "Kubernetes", "Terraform", "CI/CD", "AWS · EC2, S3, IAM"] },
  {
    title: "AI, systems & concepts",
    items: ["RAG systems", "Pandas", "NumPy", "Scikit-learn", "Feature Engineering", "EDA", "Supervised Learning", "Unsupervised Learning", "TCP/IP", "NAT", "DHCP", "Routing", "Cisco Networking", "OpenMP", "MPI", "OpenCL", "SIMD", "Data Structures", "Algorithms", "Operating Systems", "OOP", "Software Design", "System Architecture", "SDLC"],
  },
];

const rotatingSkills = [
  "C++",
  "Python",
  "Java",
  "JavaScript",
  "React",
  "FastAPI",
  "Node.js",
  "RAG Systems",
  "Docker",
  "Kubernetes",
  "Terraform",
  "AWS",
  "GitHub Actions",
  "PostgreSQL",
  "System Design",
  "Networking",
];

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const applyTheme = (theme: "dark" | "light") => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage failures (private mode/restricted browser settings).
    }
  };

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    applyTheme(theme);
  }, [isDark]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    let hasPlayed = false;

    try {
      hasPlayed = window.localStorage.getItem("introPlayed") === "1";
    } catch {
      hasPlayed = false;
    }

    if (hasPlayed) {
      return;
    }

    document.documentElement.classList.add("intro-once");

    const timer = window.setTimeout(() => {
      document.documentElement.classList.remove("intro-once");

      try {
        window.localStorage.setItem("introPlayed", "1");
      } catch {
        // Ignore storage restrictions and continue without persistence.
      }
    }, 1700);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.classList.remove("intro-once");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setIsDark((currentTheme) => !currentTheme);
  };

  return (
    <main className="page-shell" data-theme={isDark ? "dark" : "light"}>
      <nav className="nav">
        <a href="#top" className="brand" onClick={closeMenu}>
          ARS<span>®</span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#top" onClick={closeMenu}>Home</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </div>

        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={!isDark} aria-label={`Switch to ${isDark ? "light" : "dark"} mode`} title={`Switch to ${isDark ? "light" : "dark"} mode`}>
          {isDark ? "☼" : "◐"}
        </button>
        <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
      </nav>

      <section id="top" className="hero reveal is-visible">
        <div className="hero-main">
          <p className="eyebrow">
            <span /> Lahore, Pakistan · Available for work
          </p>
          <h1>
            <span className="name-line">Abdur Raheem</span>
            <span className="name-line accent-name">Shaikh.</span>
          </h1>
          <p className="hero-intro">
            FAST CS graduate focused on full-stack development, AI-powered workflows, and thoughtful products that solve real problems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore my work
            </a>
            <a className="button simple-link" href="#contact">
              Let’s connect →
            </a>
          </div>
        </div>

        <aside className="hero-note hero-console">
          <div className="console-bar"><span /><span /><span /><b>now-building</b></div>
          <p className="console-prompt">raheem@portfolio:~$</p>
          <strong>Turning good ideas into products people can actually use.</strong>
          <div className="console-lines">
            <span><i>01</i> Full-stack apps</span>
            <span><i>02</i> AI workflows</span>
            <span><i>03</i> DevOps</span>
          </div>
          <small><em>status:</em> curious, building, and ready for the next challenge.</small>
        </aside>
      </section>

      <section className="skills-ticker reveal" aria-label="Core skills">
        <div className="skills-ticker-track">
          {[...rotatingSkills, ...rotatingSkills].map((skill, index) => (
            <span key={`${skill}-${index}`}>
              {skill}
              <i aria-hidden="true">✦</i>
            </span>
          ))}
        </div>
      </section>

      <section id="work" className="section work-section reveal">
        <header className="section-heading reveal">
          <p className="eyebrow">Selected work</p>
          <div>
            <h2>Ideas turned into working products.</h2>
            <p>
              From voice-led job discovery to accessible communication tools, each project starts with a practical problem and ends with a considered solution.
            </p>
          </div>
        </header>

        <article className="feature-project reveal">
          <div className="feature-copy">
            <p className="eyebrow">Final Year Project</p>
            <h3>VoxJobs</h3>
            <p className="feature-summary">
              VoxJobs is a voice-enabled AI job assistant made for Pakistan. It supports natural job searching through speech-to-text, semantic RAG search, text-to-speech responses, and direct application workflows.
            </p>

            <div className="fyp-highlights" aria-label="VoxJobs highlights">
              <ul>
                <li>Voice-driven job search with Speech-to-Text and Text-to-Speech.</li>
                <li>RAG pipeline for semantic matching with vector embeddings.</li>
                <li>Real-time job scraping from Rozee.pk, Mustakbil.com, and Jobz.pk.</li>
              </ul>
              <ul>
                <li>Recruiter dashboard for posting jobs and receiving CVs.</li>
                <li>Mock interview practice to improve applicant readiness.</li>
                <li>WebSocket communication for real-time assistant responses.</li>
              </ul>
            </div>
          </div>

          <div className="video-frame">
            <video src="/voxjobs-demo.mp4" autoPlay muted loop playsInline preload="none" />
          </div>

          <div className="feature-tags" aria-label="VoxJobs stack tags">
            <span>Speech-to-text</span>
            <span>RAG</span>
            <span>Text-to-speech</span>
            <span>FastAPI</span>
            <span>PostgreSQL (Supabase)</span>
            <span>Vector DB (Chroma)</span>
            <span>LLMs</span>
            <span>React</span>
          </div>
        </article>

        <div className="project-rail-heading reveal">
          <p>More selected projects</p>
          <span>Scroll sideways to explore <b aria-hidden="true">→</b></span>
        </div>

        <div className="project-rail" aria-label="Selected projects">
          {projects.map((project, index) => (
            <article
              className="project-card reveal"
              key={project.title}
              style={{ "--reveal-delay": `${index * 0.08}s` } as CSSProperties}
            >
              <span className="project-label">{project.label}</span>
              <h3>{project.title}</h3>
              <p className="stack">{project.stack}</p>
              <p>{project.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section about-section reveal">
        <header className="section-heading compact reveal">
          <p className="eyebrow">About</p>
          <div>
            <h2>Curious by default. Practical by design.</h2>
            <p>I enjoy taking an unclear idea, finding the right technical path, and delivering something people can rely on.</p>
          </div>
        </header>

        <div className="about-grid">
          <div className="about-copy reveal">
            <p>
              I’m a FAST CS graduate with experience across full-stack development, AI-assisted workflows, and DevOps practices. I care about the details that make software feel trustworthy: clear flows, dependable systems, and thoughtful decisions.
            </p>
            <p>
              At NETSOL Technologies, I worked on FastAPI and React applications with authentication and API integrations. As a Computer Networks Lab Demonstrator at FAST NUCES, I learned how to explain technical problems clearly and guide others through them.
            </p>
          </div>

          <div className="focus-card reveal">
            <span>What I bring</span>
            <ul>
              <li>End-to-end product thinking</li>
              <li>Strong problem solving</li>
              <li>Clear technical communication</li>
              <li>Curiosity for AI and automation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="experience section reveal">
        <header className="section-heading compact reveal">
          <p className="eyebrow">Experience</p>
          <h2>Recent roles.</h2>
        </header>

        <div className="timeline reveal">
          <article>
            <span>Jun - Jul 2025</span>
            <div>
              <h3>Python Developer Intern</h3>
              <p>NETSOL Technologies</p>
            </div>
            <small>Built a FastAPI and React application, including authentication workflows and API integration.</small>
          </article>
          <article>
            <span>Jan - May 2025</span>
            <div>
              <h3>Lab Demonstrator</h3>
              <p>FAST NUCES · Computer Networks</p>
            </div>
            <small>Guided students through networking labs, protocol troubleshooting, and configurations.</small>
          </article>
        </div>
      </section>

      <section className="education-section reveal" aria-labelledby="education-heading">
        <p className="eyebrow">Education</p>
        <div className="education-row">
          <div>
            <h2 id="education-heading">Bachelor of Science in Computer Science</h2>
            <p>FAST NUCES, Islamabad</p>
          </div>
          <span>Sep 2022 - Jun 2026</span>
        </div>
      </section>

      <section className="education-section achievement-section reveal" aria-labelledby="achievement-heading">
        <p className="eyebrow">Achievement</p>
        <div className="education-row">
          <div>
            <h2 id="achievement-heading">Dean’s List</h2>
            <p>Recognized for achieving a GPA of 3.5+.</p>
          </div>
          <span>Spring 2026</span>
        </div>
      </section>

      <section className="education-section reveal" aria-labelledby="volunteer-heading">
        <p className="eyebrow">Volunteer Experience</p>
        <div className="education-row">
          <div>
            <h2 id="volunteer-heading">Usher - Job Fair / Open House 2025</h2>
            <p>FAST National University of Computer and Emerging Sciences (FAST-NUCES), Islamabad</p>
            <p>- Assisted in organizing and managing the Job Fair/Open House 2025, ensuring smooth coordination of attendees and event flow.</p>
            <p>- Guided visitors, managed registrations, and provided logistical support to enhance participant experience.</p>
            <p>- Collaborated with faculty and student teams to handle on-ground event operations efficiently.</p>
          </div>
          <span>2025</span>
        </div>
      </section>

      <section className="section skills-section reveal">
        <header className="section-heading compact reveal">
          <p className="eyebrow">Skills &amp; concepts</p>
          <div>
            <h2>A practical technical toolkit.</h2>
            <p>
              Tools I have used to ship applications, combined with the fundamentals I use to reason about systems and solve problems.
            </p>
          </div>
        </header>

        <div className="skill-groups reveal">
          {skillGroups.map((group, index) => (
            <article key={group.title} style={{ "--reveal-delay": `${index * 0.1}s` } as CSSProperties}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="site-footer reveal">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-kicker">Have a project in mind?</p>
            <a className="footer-cta" href="mailto:abdurraheemshaikh155@gmail.com">Let’s make it useful <span aria-hidden="true">↗</span></a>
            <p className="footer-copy">Building useful products with code, systems thinking, and a bias for clarity.</p>
          </div>

          <div className="footer-links">
            <span>Explore</span>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links footer-socials">
            <span>Elsewhere</span>
            <a href="https://www.linkedin.com/in/abdur-raheem-shaikh-55b0382b5/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/abdurraheemshaikh" target="_blank" rel="noreferrer">GitHub</a>
            <p className="footer-status"><span className="live-dot" />Open to opportunities</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Abdur Raheem Shaikh</span>
          <span>Lahore, Pakistan</span>
        </div>
      </footer>
    </main>
  );
}
