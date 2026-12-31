import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Code2, Database,
  BrainCircuit, Layers3, Menu, X, ExternalLink, Terminal, Award,
  Users, GraduationCap, Sparkles, Cpu, GitBranch
} from "lucide-react";
import "./styles.css";

const roles = ["Full Stack Developer", "Python Developer", "AI & Data Enthusiast", "Problem Solver"];

function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const delay = deleting ? 45 : 85;
    const timer = setTimeout(() => {
      if (!deleting && typed === current) {
        setTimeout(() => setDeleting(true), 950);
      } else if (deleting && typed === "") {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      } else {
        setTyped(current.slice(0, typed.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  const closeMenu = () => setMenuOpen(false);
  const nav = ["About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span>PK</span><b>PRANJAL<span>.</span></b></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="mailto:kpranjal2629@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hello">Hello, I'm</p>
            <h1>Pranjal<br/><span>Khandale.</span></h1>
            <div className="role-line"><span className="role-prefix">I build as a</span> <strong>{typed}<i className="cursor">|</i></strong></div>
            <p className="hero-description">
              I’m a Computer Science student who enjoys turning ideas into useful digital experiences —
              from full-stack applications to Python-powered problem solving and AI-driven prototypes.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href="mailto:kpranjal2629@gmail.com">Contact me <Mail size={16}/></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/kpranjal2629-pixel" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href="https://www.linkedin.com/in/pranjal-khandale" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href="mailto:kpranjal2629@gmail.com" aria-label="Email"><Mail/></a>
              <span className="social-caption">Pune, Maharashtra · India</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="photo-frame">
              <div className="photo-glow"/>
              <img src="/pranjal.webp" alt="Portrait of Pranjal Khandale" />
            </div>
            <div className="floating-card card-code"><Terminal size={17}/><span><b>Building</b><small>one idea at a time</small></span></div>
            <div className="floating-card card-tech"><Code2 size={17}/><span><b>Developer</b><small>curious by nature</small></span></div>
            <div className="visual-tag"><Sparkles size={14}/> CREATIVE • TECHNICAL • CURIOUS</div>
          </div>
          <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading"><p className="kicker">01 / ABOUT</p><h2>Curiosity into <span>creation.</span></h2></div>
          <div className="about-grid">
            <div className="about-text">
              <p className="lead">I’m Pranjal, a B.Tech Computer Science and Engineering student at JSPM’s Rajarshi Shahu College of Engineering, Pune.</p>
              <p>I’m interested in full-stack development, Python, AI and data-driven problem solving. I enjoy exploring technologies, building prototypes and collaborating with teams to turn real-world challenges into practical solutions.</p>
              <p>Outside development, I contribute to curation activities as a member of the TEDx club at my college.</p>
            </div>
            <div className="stats-grid">
              <div className="stat-card"><span>01</span><b>Independent</b><small>project prototype</small></div>
              <div className="stat-card"><span>06</span><b>Team members</b><small>led for SIH project</small></div>
              <div className="stat-card"><span>2029</span><b>Graduation</b><small>expected B.Tech</small></div>
              <div className="stat-card"><span>∞</span><b>Learning</b><small>always in progress</small></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><p className="kicker">02 / TOOLKIT</p><h2>Skills & <span>technologies.</span></h2><p className="section-sub">Tools and concepts I’m learning and using to build.</p></div>
          <div className="skills-grid">
            <Skill icon={<Code2/>} title="Programming" items={["Python","C","C++","Java","JavaScript","SQL"]}/>
            <Skill icon={<Layers3/>} title="Web development" items={["HTML","CSS","React.js","Node.js"]}/>
            <Skill icon={<Database/>} title="Databases" items={["MongoDB","PostgreSQL","Redis"]}/>
            <Skill icon={<BrainCircuit/>} title="CS & emerging tech" items={["Data Structures & Algorithms","Artificial Intelligence","Machine Learning","Blockchain concepts"]}/>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading"><p className="kicker">03 / SELECTED WORK</p><h2>Projects that <span>make ideas real.</span></h2><p className="section-sub">A selection of projects and prototypes I’ve worked on.</p></div>
          <div className="projects-grid">
            <article className="project-card featured">
              <div className="project-top"><span className="project-number">01 / HACKATHON</span><span className="project-icon"><GitBranch/></span></div>
              <h3>AI-Powered Automatic Block Planning for Indian Railways</h3>
              <p className="project-summary">A team-led solution exploring AI-based criticality prediction and optimization to support more efficient railway block planning.</p>
              <div className="project-points"><p>↳ Led a six-member team for SIH 2026 institute-level selection.</p><p>↳ Explored XGBoost-based prediction and constraint optimization for scheduling.</p></div>
              <div className="tag-list">{["Python","XGBoost","FastAPI","React.js","OR-Tools / CP-SAT","PostgreSQL"].map(t=><span key={t}>{t}</span>)}</div>
              <div className="project-footer"><span>Team Leader · SIH 2026</span><span className="project-status">GitHub link coming soon</span></div>
            </article>
            <article className="project-card">
              <div className="project-top"><span className="project-number">02 / INDEPENDENT PROTOTYPE</span><span className="project-icon honey">✳</span></div>
              <h3>Honey Chain</h3>
              <p className="project-summary">A smart honey traceability prototype designed to improve transparency from hive monitoring through harvest, quality testing and packaging.</p>
              <div className="project-points"><p>↳ Dashboard concept for hive temperature, humidity and colony activity.</p><p>↳ AI analytics concepts for colony health, disease risk and yield prediction.</p><p>↳ Simulated blockchain verification and consumer QR verification.</p></div>
              <div className="tag-list">{["HTML","CSS","JavaScript","React.js","Node.js","PostgreSQL","Blockchain simulation"].map(t=><span key={t}>{t}</span>)}</div>
              <div className="project-footer"><span>Independent development</span><span className="project-status">Prototype</span></div>
            </article>
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-heading"><p className="kicker">04 / JOURNEY</p><h2>Learning, leading & <span>growing.</span></h2></div>
          <div className="journey-grid">
            <div className="journey-column">
              <h3><GraduationCap/> Education</h3>
              <div className="timeline-item"><span className="timeline-dot"/><small>2025 — 2029</small><b>B.Tech, Computer Science & Engineering</b><p>JSPM’s Rajarshi Shahu College of Engineering, Pune</p></div>
              <div className="timeline-item"><span className="timeline-dot"/><small>12th · 84.50%</small><b>Girna Prasarak Mandal</b><p>Chalisgaon, Maharashtra</p></div>
              <div className="timeline-item"><span className="timeline-dot"/><small>10th · 93.20%</small><b>Good Shepherd Academy</b><p>Chalisgaon, Maharashtra</p></div>
            </div>
            <div className="journey-column">
              <h3><Users/> Leadership & activities</h3>
              <div className="timeline-item"><span className="timeline-dot"/><small>2026</small><b>Team Leader · SIH 2026</b><p>Led a six-member team working on an AI-powered railway block planning problem.</p></div>
              <div className="timeline-item"><span className="timeline-dot"/><small>College activity</small><b>Curation Team Member · TEDx Club</b><p>Contribute to curation activities and event content planning.</p></div>
              <h3 className="cert-heading"><Award/> Certifications</h3>
              <div className="cert-item"><b>Red Hat System Administration I</b><span>RH124 – RHA · Version 10</span></div>
              <div className="cert-item"><b>Introduction to MongoDB</b><span>Simplilearn SkillUp</span></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <p className="kicker">05 / GET IN TOUCH</p>
            <h2>Have an idea?<br/><span>Let’s build it.</span></h2>
            <p className="contact-copy">I’m open to connecting, learning and exploring opportunities in development and technology.</p>
            <a className="button primary" href="mailto:kpranjal2629@gmail.com">Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links">
              <a href="mailto:kpranjal2629@gmail.com"><Mail/> kpranjal2629@gmail.com</a>
              <a href="https://www.linkedin.com/in/pranjal-khandale" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={13}/></a>
              <a href="https://github.com/kpranjal2629-pixel" target="_blank" rel="noreferrer"><Github/> GitHub <ExternalLink size={13}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span>PK</span><b>PRANJAL<span>.</span></b></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Pranjal Khandale.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

function Skill({icon,title,items}) {
  return <div className="skill-card"><div className="skill-icon">{icon}</div><h3>{title}</h3><div className="tag-list">{items.map(item=><span key={item}>{item}</span>)}</div></div>;
}

createRoot(document.getElementById("root")).render(<App/>);