"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "abdurraheemshaikh155@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/abdur-raheem-shaikh-55b0382b5/";

const experience = [
  {
    date: "Sep 2026 – Present",
    role: "Product Experience Analyst",
    org: "US Mobile",
    points: [
      "Engage directly with customers to investigate technical and service-related issues, troubleshoot problems, and drive resolutions.",
      "Evaluate product experiences and identify recurring challenges and opportunities to improve service delivery.",
      "Develop hands-on understanding of US telecom infrastructure, MVNO operations, and multi-network environments, including Warp, Dark Star, and Light Speed.",
      "Translate real-world customer issues into actionable insights to improve product experience, service quality, and reliability.",
    ],
    tech: [] as string[],
  },
  {
    date: "Jun – Jul 2025",
    role: "Python Developer Intern",
    org: "NETSOL Technologies Pakistan",
    points: [
      "Developed a full-stack real-estate web application using FastAPI (Python) for the backend and React.js for the frontend.",
      "Implemented backend authentication workflows and integrated frontend requests using Axios for client-server communication.",
      "Worked with SQLAlchemy and PostgreSQL while collaborating with the team on API integration, deployment, and backend optimization.",
    ],
    tech: ["Python", "FastAPI", "React.js", "PostgreSQL", "SQLAlchemy", "Axios"],
  },
  {
    date: "Jan – May 2025",
    role: "Lab Demonstrator, Computer Networks",
    org: "FAST National University of Computer and Emerging Sciences, Islamabad",
    points: ["Guided students through networking concepts and practical exercises, including configuring and troubleshooting network protocols."],
    tech: [] as string[],
  },
];

const skills = [
  { title: "Programming", icon: "</>", span: "", items: ["C++", "Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS", "Assembly", "SFML"] },
  { title: "Web & databases", icon: "◧", span: "", items: ["React.js", "TypeScript", "FastAPI", "REST APIs", "Axios", "PostgreSQL", "SQL"] },
  { title: "DevOps & cloud", icon: "⚙", span: "", items: ["Docker", "Docker Compose", "Kubernetes", "Terraform", "AWS (EC2, S3, IAM)", "GitHub Actions", "CI/CD"] },
  { title: "AI / ML", icon: "✦", span: "", items: ["Machine Learning", "Data Preprocessing", "Feature Engineering", "Neural Networks"] },
  { title: "Generative AI", icon: "◈", span: "wide", items: ["RAG", "LangChain", "Prompt Engineering", "Embeddings", "LLM-based Chatbots", "OpenAI API", "Hugging Face Transformers"] },
  { title: "Tools", icon: "✎", span: "", items: ["Git", "GitHub", "Jira", "Postman", "Cursor", "GitHub Copilot"] },
  { title: "Customer & product", icon: "☺", span: "wide", items: ["Issue investigation", "Troubleshooting", "Product experience analysis", "Telecom / MVNO", "Collaboration", "Communication"] },
  { title: "Core concepts", icon: "∑", span: "full", items: ["OOP", "Data Structures & Algorithms", "Operating Systems", "Computer Networks", "Distributed Systems", "Agile / Scrum"] },
];

const vox = [
  "Voice-driven job search and applications through Speech-to-Text and Text-to-Speech",
  "RAG pipeline with vector embeddings for semantic job matching",
  "Job scraping and ingestion, plus automated application workflows",
  "AI mock-interview module that evaluates answers and gives feedback",
];

const projects = [
  {
    title: "LLM Document Query Assistant",
    tag: "RAG · GenAI",
    stack: ["Python", "LangChain", "FAISS", "OpenAI API"],
    text: "Question-answering over large PDFs using embedding retrieval, custom prompt pipelines, and metadata-filtered hybrid search.",
  },
  {
    title: "Whispering Hands",
    tag: "Accessibility · Vision",
    stack: ["React", "FastAPI", "MediaPipe", "OpenCV"],
    text: "Real-time sign-language alphabet translator with hand-gesture recognition, sign-to-text conversion, and speech output.",
  },
  {
    title: "Real Estate Marketplace",
    tag: "Full stack",
    stack: ["React", "FastAPI", "PostgreSQL", "JWT"],
    text: "Property platform with secure APIs, dynamic search, and dashboards for users, builders, and agents.",
  },
  {
    title: "Event Booking Platform",
    tag: "Microservices",
    stack: ["Docker", "Kubernetes", "REST"],
    text: "Containerized booking services with REST APIs, orchestration, and scalable deployment.",
  },
  {
    title: "AI-Powered TORCS Driver",
    tag: "Machine learning",
    stack: ["Python", "Neural Networks", "TORCS"],
    text: "Feedforward network trained on human driving data for real-time steering, throttle, and braking decisions.",
  },
  {
    title: "Console Booking System",
    tag: "Java · OOP",
    stack: ["Java", "OOP"],
    text: "Multi-role reservation system covering hotel, restaurant, cinema, and rental bookings.",
  },
];


function LogoMark() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="0.55" stopColor="var(--accent-2)" />
          <stop offset="1" stopColor="var(--accent-3)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#lg)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 56 L32 8 L55 56" />
        <path d="M20 40 H44" strokeWidth="4.4" />
      </g>
      <g fill="url(#lg)">
        <circle cx="32" cy="9" r="5.4" />
        <circle cx="19" cy="40" r="3.8" />
        <circle cx="45" cy="40" r="3.8" />
      </g>
    </svg>
  );
}

function LazyVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = "/voxjobs-demo.mp4";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} muted loop playsInline controls preload="none" aria-label="VoxJobs demo video" />;
}

const chatter = ["Hi, I’m Abdur 👋", "Psst… VoxJobs is worth a look", "Say hi on LinkedIn!", "Scroll down, there’s more", "Need a hand? Drop me an email"];

function Buddy() {
  const svg = useRef<SVGSVGElement>(null);
  const [line, setLine] = useState(0);
  const [show, setShow] = useState(false);
  const timer = useRef<number>(0);

  const say = (i: number) => {
    setLine(i);
    setShow(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShow(false), 3800);
  };

  useEffect(() => {
    const t = window.setTimeout(() => say(0), 1800);
    const onMove = (e: PointerEvent) => {
      const el = svg.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const m = Math.max(1, Math.hypot(dx, dy));
      const k = Math.min(1, m / 160);
      el.style.setProperty("--px", `${(dx / m) * 2.6 * k}px`);
      el.style.setProperty("--py", `${(dy / m) * 2 * k}px`);
      el.style.setProperty("--tilt", `${Math.max(-1, Math.min(1, dx / 500)) * 7}deg`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(timer.current);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="buddy">
      <div className={`bubble ${show ? "on" : ""}`} role="status">
        {chatter[line]}
      </div>
      <button className="buddy-btn" onClick={() => say((line + 1) % chatter.length)} aria-label="Say hi to the avatar">
        <svg ref={svg} viewBox="0 0 100 100" className="avatar" aria-hidden="true">
          <path className="cl-body" d="M10 100 Q10 72 50 70 Q90 72 90 100 Z" />
          <path className="cl-collar" d="M30 73 Q50 90 70 73 Q64 67 50 67 Q36 67 30 73 Z" />
          <g className="cl-string" strokeWidth="1.8" strokeLinecap="round">
            <path d="M45 82 L44 93" />
            <path d="M55 82 L56 93" />
          </g>
          <path d="M42 60 V71 Q50 77 58 71 V60 Z" fill="#d79a6f" />
          <g className="head">
            <circle cx="29.5" cy="50" r="4.2" fill="#d9976a" />
            <circle cx="70.5" cy="50" r="4.2" fill="#d9976a" />
            <circle cx="50" cy="48" r="21" fill="#e9b28a" />
            <path d="M29.5 52 Q31 70 50 72 Q69 70 70.5 52 Q66 66 50 67 Q34 66 29.5 52 Z" fill="#2a2126" opacity="0.88" />
            <circle cx="36" cy="57" r="4" fill="#ff8f8f" opacity="0.22" />
            <circle cx="64" cy="57" r="4" fill="#ff8f8f" opacity="0.22" />
            <path d="M43.5 61 Q50 66 56.5 61" stroke="#8a4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M43 57.5 Q50 54.5 57 57.5" stroke="#2a2126" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d="M28 46 Q23 22 50 17 Q77 22 72 46 Q69 34 50 32 Q31 34 28 46 Z" fill="#1b1a20" />
            <g fill="#1b1a20">
              <circle cx="27" cy="40" r="5" />
              <circle cx="26" cy="32" r="6" />
              <circle cx="31" cy="24" r="7" />
              <circle cx="39" cy="19" r="7.5" />
              <circle cx="49" cy="16" r="8" />
              <circle cx="59" cy="19" r="7.5" />
              <circle cx="68" cy="24" r="7" />
              <circle cx="74" cy="32" r="6" />
              <circle cx="73" cy="40" r="5" />
              <circle cx="38" cy="33" r="5" />
              <circle cx="46" cy="31" r="5" />
              <circle cx="54" cy="31" r="5" />
              <circle cx="62" cy="33" r="5" />
            </g>
            <g stroke="#43414f" strokeWidth="1.2" fill="none" strokeLinecap="round">
              <path d="M34 20 q4 -3 8 -1" />
              <path d="M54 14 q5 -2 8 1" />
              <path d="M66 22 q4 0 6 4" />
            </g>
            <path d="M36 41.5 Q41 39 46 41.5 M54 41.5 Q59 39 64 41.5" stroke="#1b1a20" strokeWidth="2" fill="none" strokeLinecap="round" />
            <g className="eyes">
              <circle cx="41" cy="48" r="4.6" fill="#fff" />
              <circle cx="59" cy="48" r="4.6" fill="#fff" />
              <g className="pupils">
                <circle cx="41" cy="48" r="2.5" fill="#1b1a20" />
                <circle cx="59" cy="48" r="2.5" fill="#1b1a20" />
                <circle cx="42" cy="47" r="0.85" fill="#fff" />
                <circle cx="60" cy="47" r="0.85" fill="#fff" />
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menu, setMenu] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    document.documentElement.classList.add("motion");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    let pending = false;
    const onMove = (e: PointerEvent) => {
      if (pending) return;
      pending = true;
      const { clientX, clientY } = e;
      const target = e.target as HTMLElement;
      requestAnimationFrame(() => {
        pending = false;
        const spot = target.closest<HTMLElement>(".spot");
        if (!spot) return;
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${clientX - r.left}px`);
        spot.style.setProperty("--my", `${clientY - r.top}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme-v2", next);
    } catch {}
  };

  return (
    <>
      <Buddy />
      <div className="progress" ref={progress} aria-hidden="true" />
      <div className="bg" aria-hidden="true">
        <i className="blob b1" />
        <i className="blob b2" />
      </div>

      <header className="nav">
        <a href="#top" className="brand">
          <LogoMark />
          <span className="brand-text">
            <strong>Abdur Raheem</strong>
            <small>Software · AI</small>
          </span>
        </a>
        <nav className={`nav-links ${menu ? "open" : ""}`} aria-label="Primary" onClick={() => setMenu(false)}>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <a className="btn small primary" href="#contact">
            Get in touch
          </a>
          <button className={`burger ${menu ? "open" : ""}`} onClick={() => setMenu((m) => !m)} aria-label="Toggle menu" aria-expanded={menu}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="hello anim" style={{ ["--i" as string]: 0 }}>
              <span className="live" /> Abdur Raheem Shaikh · Lahore, Pakistan
            </p>
            <h1 className="anim" style={{ ["--i" as string]: 1 }}>
              Turning customer problems into <span className="grad">working software.</span>
            </h1>
            <div className="creds anim" style={{ ["--i" as string]: 2 }}>
              <span>FAST-NUCES · CS 2026 · Dean’s List</span>
              <span>Product Experience Analyst · US Mobile</span>
            </div>
            <p className="lead anim" style={{ ["--i" as string]: 3 }}>
              I’m a Computer Science graduate who writes code across full-stack and AI, and talks to customers every day at US Mobile. I like closing
              the gap between what gets built and what people actually need.
            </p>
            <div className="cta-row anim" style={{ ["--i" as string]: 4 }}>
              <a className="btn primary" href="#projects">
                View my work
              </a>
              <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="btn ghost" href="#contact">
                Contact →
              </a>
            </div>
          </div>

          <div className="portrait anim" style={{ ["--i" as string]: 2 }}>
            <span className="big-name" aria-hidden="true">
              ABDUR
            </span>
            <div className="frame">
              <img src="/abdur.jpg" alt="Portrait of Abdur Raheem Shaikh" width={720} height={900} fetchPriority="high" decoding="async" />
            </div>
            <div className="float f1">
              <b>Engineer</b>
              <span>Full-stack · AI · DevOps</span>
            </div>
            <div className="float f2">
              <b>Customer-first</b>
              <span>Real issues, real fixes</span>
            </div>
          </div>
        </section>

        <section id="experience" className="section reveal">
          <p className="kicker">01 · Experience</p>
          <h2>Where I’ve worked</h2>
          <div className="timeline stagger">
            {experience.map((e) => (
              <article className="spot glass" key={e.role}>
                <span className="date">{e.date}</span>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {e.tech.length > 0 && (
                    <div className="chips small tech">
                      {e.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section reveal">
          <p className="kicker">02 · Technical skills</p>
          <h2>What I work with</h2>
          <div className="skills stagger">
            {skills.map((g) => (
              <div className={`spot glass skill ${g.span}`} key={g.title}>
                <div className="skill-head">
                  <i>{g.icon}</i>
                  <h3>{g.title}</h3>
                  <small>{g.items.length}</small>
                </div>
                <div className="chips">
                  {g.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="reveal">
            <p className="kicker">03 · Projects</p>
            <h2>Things I’ve built</h2>
          </div>

          <div className="feature spot glass reveal">
            <div className="feature-text">
              <span className="badge">Final Year Project</span>
              <h3>VoxJobs</h3>
              <p className="sub">A voice-based AI job assistant that lets people find and apply for jobs just by talking.</p>
              <ul className="ticks">
                {vox.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
              <p className="role">
                <b>My role:</b> job scraping and ingestion, backend architecture, automated application workflows, the mock-interview module, and
                team coordination with Jira.
              </p>
              <div className="chips">
                {["Speech-to-Text", "Text-to-Speech", "RAG", "FastAPI", "PostgreSQL", "Chroma", "LLMs", "React"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="video">
              <LazyVideo />
            </div>
          </div>

          <div className="grid stagger reveal">
            {projects.map((p) => (
              <article className="card spot glass" key={p.title}>
                <span className="tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips small">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section reveal">
          <p className="kicker">04 · Education</p>
          <h2>Education &amp; recognition</h2>
          <div className="edu stagger">
            <article className="card spot glass">
              <span className="tag">Sep 2022 – Jun 2026</span>
              <h3>BS Computer Science</h3>
              <p>FAST National University of Computer and Emerging Sciences, Islamabad</p>
            </article>
            <article className="card spot glass">
              <span className="tag">Spring 2026 · Fall 2026</span>
              <h3>Dean’s List</h3>
              <p>Awarded for a GPA of 3.5+.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact reveal">
          <p className="kicker">05 · Contact</p>
          <h2>Let’s connect</h2>
          <p className="muted">The best way to reach me is by email or LinkedIn.</p>
          <div className="contact-cards stagger">
            <a className="spot glass link-card" href={`mailto:${EMAIL}`}>
              <span className="tag">Email</span>
              <strong>{EMAIL}</strong>
              <em>Write to me →</em>
            </a>
            <a className="spot glass link-card" href={LINKEDIN} target="_blank" rel="noreferrer">
              <span className="tag">LinkedIn</span>
              <strong>Abdur Raheem Shaikh</strong>
              <em>Connect on LinkedIn ↗</em>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Abdur Raheem Shaikh</span>
        <span>Lahore, Pakistan</span>
      </footer>
    </>
  );
}
