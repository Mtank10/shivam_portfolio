import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["skills", "experience", "projects", "learning", "contact"];

const SKILLS = [
  { icon: "⚡", name: "Node.js", sub: "Backend Runtime", level: 88, ai: false },
  { icon: "🔗", name: "Express.js", sub: "Web Framework", level: 85, ai: false },
  { icon: "◈", name: "GraphQL", sub: "API Design", level: 78, ai: false },
  { icon: "⚛", name: "React / Next", sub: "Frontend", level: 75, ai: false },
  { icon: "🛢", name: "PostgreSQL", sub: "Relational DB", level: 80, ai: false },
  { icon: "🍃", name: "MongoDB", sub: "NoSQL DB", level: 82, ai: false },
  { icon: "🤖", name: "LangChain", sub: "AI Agents", level: 72, ai: true },
  { icon: "🕸", name: "LangGraph", sub: "Agent Graphs", level: 68, ai: true },
  { icon: "🔍", name: "RAG / pgvector", sub: "Vector Search", level: 65, ai: true },
  { icon: "🔴", name: "Redis", sub: "Caching", level: 70, ai: false },
  { icon: "🐳", name: "Docker", sub: "DevOps", level: 65, ai: false },
  { icon: "☁", name: "Supabase", sub: "BaaS / Auth", level: 74, ai: false },
];

const TECH_PILLS = [
  { label: "JavaScript", ai: false }, { label: "TypeScript", ai: false },
  { label: "Java", ai: false }, { label: "JWT / OAuth", ai: false },
  { label: "REST APIs", ai: false }, { label: "MySQL", ai: false },
  { label: "Prisma ORM", ai: false }, { label: "TailwindCSS", ai: false },
  { label: "AWS (Basic)", ai: false }, { label: "Git / Linux", ai: false },
  { label: "OpenAI API", ai: true }, { label: "Google Auth", ai: true },
  { label: "Vibe Coding", ai: true }, { label: "Agile", ai: false },
];

const EXPERIENCE = [
  {
    role: "Backend Developer Intern",
    company: "Forty4 Tech Pvt Ltd — Remote, India",
    date: "Oct 2025 – Present",
    desc: "Developing and maintaining RESTful APIs using Node.js and Express.js. Designed scalable backend architecture, integrated Razorpay payment gateway, and implemented JWT-based authentication with role-based access control.",
    tags: ["Node.js", "Express", "JWT", "Razorpay", "React"],
  },
  {
    role: "Full Stack Freelancer",
    company: "Remote, India",
    date: "May 2024 – Jun 2025",
    desc: "Designed and developed a full-stack pet care platform with veterinary appointment booking and room reservations. Built RESTful APIs for scheduling and availability management.",
    tags: ["Node.js", "REST APIs", "Full Stack", "Client Work"],
  },
  {
    role: "Software Developer Intern",
    company: "Croptr Tech Pvt Ltd — Remote, India",
    date: "Sept 2023 – Feb 2024",
    desc: "Built RESTful APIs with Express.js and Node.js for agritech applications. Managed MongoDB/MySQL databases ensuring data integrity for thousands of records within an Agile team.",
    tags: ["Express.js", "MongoDB", "MySQL", "Agile"],
  },
];

const PROJECTS = [
  {
    num: "01",
    type: "AI PROJECT",
    name: "Continuum",
    desc: "AI-powered full stack application with RAG pipeline, LangChain/LangGraph agents, pgvector semantic search, Supabase backend, Google Auth, and OpenAI integration — built end-to-end in TypeScript.",
    tags: ["LangChain", "LangGraph", "RAG", "pgvector", "OpenAI", "Supabase", "TypeScript", "Google Auth"],
    link: "https://kontiv.com/continuum",
    linkLabel: "kontiv.com/continuum",
    ai: true,
    live: false,
  },
  {
    num: "02",
    type: "PROJECT",
    name: "MealMuse",
    desc: "Full-stack recipe sharing platform with React frontend and GraphQL/Apollo backend. Integrated Google OAuth 2.0 for thousands of users with Prisma ORM on PostgreSQL.",
    tags: ["Node.js", "GraphQL", "PostgreSQL", "Prisma", "OAuth 2.0", "React"],
    link: "https://recipehub-rosy.vercel.app/",
    linkLabel: "Vetifyx",
    ai: false,
    live: true,
  },
  {
    num: "03",
    type: "PROJECT",
    name: "Pet Care Platform",
    desc: "End-to-end pet care service app with vet appointment scheduling, room booking, and real-time availability management across a Node.js REST API backend.",
    tags: ["Node.js", "REST API", "Full Stack", "Scheduling"],
    link: "https://www.vetifyx.com/",
    linkLabel: "Vetifyx",
    ai: false,
    live: true,
  },
];

const LEARNING = [
  { title: "AI App Integration", sub: "Embedding LLMs into production web apps with streaming, tool use & context management", level: 80 },
  { title: "AI Agents — LangChain", sub: "Building multi-step reasoning agents with tools, memory, and chains in TypeScript", level: 72 },
  { title: "LangGraph — TS", sub: "Stateful agent graphs, cyclic flows, human-in-the-loop patterns and multi-agent systems", level: 65 },
  { title: "Vibe Coding", sub: "AI-accelerated development — prompting, scaffolding, and iterating with LLM co-pilots", level: 85 },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView(0.08);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SkillBar({ level, ai, delay }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} style={{ marginTop: 8, height: 2, background: "rgba(255,255,255,0.07)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: visible ? `${level}%` : "0%",
        background: ai ? "linear-gradient(90deg,#f59e0b,#ff6b6b)" : "linear-gradient(90deg,#7c6aff,#00d4aa)",
        borderRadius: 2,
        transition: `width 1.2s ease ${delay}ms`,
      }} />
    </div>
  );
}

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "1rem 2.5rem",
      background: scrolled ? "rgba(10,10,15,0.92)" : "rgba(10,10,15,0.6)",
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid rgba(255,255,255,${scrolled ? 0.1 : 0.05})`,
      transition: "all 0.3s ease",
    }}>
      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em", color: "#f0eff8" }}>
        SR<span style={{ color: "#7c6aff" }}>.</span>
      </div>
      <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
        {NAV_LINKS.map((id) => (
          <li key={id}>
            <button onClick={() => scrollTo(id)} style={{
              fontFamily: "'DM Mono',monospace", fontSize: "0.74rem", letterSpacing: "0.06em",
              color: active === id ? "#f0eff8" : "#888899",
              background: "none", border: "none", cursor: "pointer",
              transition: "color 0.2s", padding: 0,
            }}>{id}</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 50); }, []);
  const anim = (delay) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div style={{ minHeight: "92vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 2.5rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* orbs */}
      {[
        { size: 420, color: "#7c6aff", top: -120, right: -100, delay: 0 },
        { size: 320, color: "#00d4aa", bottom: 40, left: -80, delay: -3 },
        { size: 220, color: "#f59e0b", top: "42%", left: "42%", delay: -5 },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%", filter: "blur(80px)", opacity: 0.17,
          width: o.size, height: o.size, background: o.color,
          top: o.top, bottom: o.bottom, left: o.left, right: o.right,
          animation: `floatOrb 8s ease-in-out ${o.delay}s infinite`,
        }} />
      ))}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400;500&family=Instrument+Serif:ital@0;1&display=swap');
        @keyframes floatOrb { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-28px) scale(1.05)} }
        @keyframes pulseDot { 0%,100%{opacity:1} 50%{opacity:0.25} }
        @keyframes scrollLine { 0%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} 51%{transform:scaleY(1);transform-origin:bottom} 100%{transform:scaleY(0);transform-origin:bottom} }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0a0a0f; }
        ::selection { background: rgba(124,106,255,0.35); }
      `}</style>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 860 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", ...anim(0) }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: "#00d4aa", border: "1px solid rgba(0,212,170,0.28)", background: "rgba(0,212,170,0.07)", padding: "6px 14px", borderRadius: 100, letterSpacing: "0.08em" }}>
            <div style={{ width: 6, height: 6, background: "#00d4aa", borderRadius: "50%", animation: "pulseDot 2s infinite" }} />
            Available for opportunities
          </div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.7rem", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.28)", background: "rgba(245,158,11,0.07)", padding: "6px 14px", borderRadius: 100, letterSpacing: "0.08em" }}>
            AI-integrated full stack
          </div>
        </div>

        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(3.5rem,9vw,7rem)", lineHeight: 0.92, letterSpacing: "-0.04em", margin: "0 0 0.3em", color: "#f0eff8", ...anim(100) }}>
          Shivam<br />
          <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.22)" }}>Raj</span>
        </h1>

        <p style={{ fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontSize: "clamp(1.1rem,2.5vw,1.6rem)", color: "#888899", margin: "0 0 1.5rem", ...anim(200) }}>
          Full Stack Engineer —{" "}
          <span style={{ fontStyle: "normal", fontFamily: "'Syne',sans-serif", color: "#7c6aff", fontWeight: 400 }}>Backend Focused</span>
        </p>

        <p style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.83rem", color: "#888899", maxWidth: 520, lineHeight: 1.85, margin: "0 0 2.5rem", ...anim(300) }}>
          Building secure, scalable web apps with REST/GraphQL APIs, AI agent integrations, LangChain/LangGraph, RAG pipelines, and robust backend systems. Based in India.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", ...anim(400) }}>
          <button onClick={() => scrollTo("projects")} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#7c6aff", color: "#fff", border: "none", padding: "0.85rem 1.9rem", borderRadius: 7, fontFamily: "'Syne',sans-serif", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer", transition: "transform 0.15s" }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "translateY(0)"}>
            View Work ↓
          </button>
          <button onClick={() => scrollTo("contact")} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "#f0eff8", border: "1px solid rgba(255,255,255,0.1)", padding: "0.85rem 1.9rem", borderRadius: 7, fontFamily: "'Syne',sans-serif", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}
            onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.28)"; e.target.style.background = "#13131a"; }} onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "transparent"; }}>
            Get in Touch
          </button>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontFamily: "'DM Mono',monospace", fontSize: "0.64rem", color: "#888899", letterSpacing: "0.1em", opacity: mounted ? 1 : 0, transition: "opacity 1s ease 1s" }}>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,rgba(255,255,255,0.2),transparent)", animation: "scrollLine 2s ease-in-out infinite" }} />
        scroll
      </div>
    </div>
  );
}

function StatsRow() {
  const stats = [
    { num: "1+", label: "YRS EXPERIENCE" },
    { num: "3", label: "INTERNSHIPS" },
    { num: "4", label: "PROJECTS" },
    { num: "AI+", label: "AGENT BUILDER" },
    { num: "7.8", label: "CGPA / 10" },
  ];
  return (
    <Reveal>
      <div style={{ display: "flex", gap: 2, padding: "0 2.5rem", marginBottom: "4rem" }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            flex: 1, background: "#13131a", border: "1px solid rgba(255,255,255,0.07)", padding: "1.25rem 1.5rem",
            borderRadius: i === 0 ? "8px 0 0 8px" : i === stats.length - 1 ? "0 8px 8px 0" : 0,
            transition: "background 0.2s", cursor: "default",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#1a1a24"}
            onMouseLeave={e => e.currentTarget.style.background = "#13131a"}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.8rem", fontWeight: 800, letterSpacing: "-0.04em", color: "#f0eff8" }}>
              {s.num.replace(/\+$/, "")}<span style={{ color: "#7c6aff" }}>{s.num.endsWith("+") ? "+" : ""}</span>
            </div>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.68rem", color: "#888899", letterSpacing: "0.07em", marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function SectionHeader({ tag, title }) {
  return (
    <>
      <Reveal><div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.7rem", letterSpacing: "0.12em", color: "#00d4aa", textTransform: "uppercase", marginBottom: "0.6rem" }}>{tag}</div></Reveal>
      <Reveal delay={60}><h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "3rem", color: "#f0eff8" }}>{title}</h2></Reveal>
    </>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 01 — skills" title="Tech Stack" />
      <Reveal delay={80}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(155px,1fr))", gap: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, overflow: "hidden", marginBottom: "2rem" }}>
          {SKILLS.map((s, i) => (
            <div key={i} style={{ background: s.ai ? "rgba(245,158,11,0.04)" : "#13131a", padding: "1.4rem", transition: "background 0.2s", cursor: "default", borderLeft: s.ai ? "1px solid rgba(245,158,11,0.12)" : undefined }}
              onMouseEnter={e => e.currentTarget.style.background = s.ai ? "rgba(245,158,11,0.09)" : "#1a1a24"}
              onMouseLeave={e => e.currentTarget.style.background = s.ai ? "rgba(245,158,11,0.04)" : "#13131a"}>
              <div style={{ fontSize: "1.3rem", marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.88rem", fontWeight: 700, marginBottom: 3, color: s.ai ? "#f59e0b" : "#f0eff8" }}>{s.name}</div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.67rem", color: "#888899" }}>{s.sub}</div>
              <SkillBar level={s.level} ai={s.ai} delay={i * 80} />
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "1.5rem" }}>
          {TECH_PILLS.map((p, i) => (
            <span key={i} style={{
              fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", padding: "6px 14px",
              border: p.ai ? "1px solid rgba(245,158,11,0.25)" : "1px solid rgba(255,255,255,0.07)",
              borderRadius: 100, color: p.ai ? "rgba(245,158,11,0.85)" : "#888899",
              transition: "all 0.2s", cursor: "default",
            }}>{p.label}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 02 — experience" title="Work History" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {EXPERIENCE.map((e, i) => (
          <Reveal key={i} delay={i * 80}>
            <div style={{ background: "#13131a", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "2rem", display: "grid", gridTemplateColumns: "1fr auto", gap: "1rem", transition: "all 0.2s", cursor: "default" }}
              onMouseEnter={el => { el.currentTarget.style.background = "#1a1a24"; el.currentTarget.style.transform = "translateX(5px)"; }}
              onMouseLeave={el => { el.currentTarget.style.background = "#13131a"; el.currentTarget.style.transform = "translateX(0)"; }}>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: 4, color: "#f0eff8" }}>{e.role}</div>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.78rem", color: "#7c6aff", marginBottom: 12 }}>{e.company}</div>
                <div style={{ fontSize: "0.82rem", color: "#888899", lineHeight: 1.75 }}>{e.desc}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                  {e.tags.map((t, j) => (
                    <span key={j} style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.65rem", color: "#00d4aa", background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)", padding: "3px 10px", borderRadius: 4 }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: "#888899", whiteSpace: "nowrap", padding: "4px 12px", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 100, height: "fit-content" }}>{e.date}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 03 — projects" title="Featured Work" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1rem" }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={i} delay={i * 80}>
            <div style={{
              background: "#13131a",
              border: `1px solid ${p.ai ? "rgba(245,158,11,0.22)" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 12, padding: "2rem", position: "relative", height: "100%",
              transition: "all 0.25s", cursor: "default",
            }}
              onMouseEnter={el => { el.currentTarget.style.transform = "translateY(-4px)"; el.currentTarget.style.borderColor = p.ai ? "rgba(245,158,11,0.4)" : "rgba(124,106,255,0.35)"; el.currentTarget.querySelector(".arrow").style.background = p.ai ? "#f59e0b" : "#7c6aff"; el.currentTarget.querySelector(".arrow").style.color = "#fff"; }}
              onMouseLeave={el => { el.currentTarget.style.transform = "translateY(0)"; el.currentTarget.style.borderColor = p.ai ? "rgba(245,158,11,0.22)" : "rgba(255,255,255,0.07)"; el.currentTarget.querySelector(".arrow").style.background = "transparent"; el.currentTarget.querySelector(".arrow").style.color = "#888899"; }}>

              <div className="arrow" style={{ position: "absolute", top: "1.5rem", right: "1.5rem", width: 34, height: 34, border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.82rem", color: "#888899", transition: "all 0.2s" }}>↗</div>

              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.65rem", color: "#888899", letterSpacing: "0.1em", marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", paddingRight: 44 }}>
                <span>{p.num} / {p.type}</span>
                {p.ai && <span style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.62rem", color: "#f59e0b", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", padding: "3px 10px", borderRadius: 100 }}>AI Agent</span>}
                {p.live && <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "'DM Mono',monospace", fontSize: "0.62rem", color: "#00d4aa", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", padding: "3px 10px", borderRadius: 100 }}><span style={{ width: 5, height: 5, background: "#00d4aa", borderRadius: "50%", animation: "pulseDot 2s infinite" }} />Live</span>}
              </div>

              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.2rem", fontWeight: 800, marginBottom: 8, color: "#f0eff8" }}>{p.name}</div>
              <div style={{ fontSize: "0.82rem", color: "#888899", lineHeight: 1.75, marginBottom: "1.2rem" }}>{p.desc}</div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1.4rem" }}>
                {p.tags.map((t, j) => (
                  <span key={j} style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.65rem", color: p.ai ? "rgba(245,158,11,0.9)" : "#00d4aa", background: p.ai ? "rgba(245,158,11,0.08)" : "rgba(0,212,170,0.08)", border: `1px solid ${p.ai ? "rgba(245,158,11,0.25)" : "rgba(0,212,170,0.2)"}`, padding: "3px 10px", borderRadius: 4 }}>{t}</span>
                ))}
              </div>

              <a href={p.link} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: p.ai ? "#f59e0b" : "#7c6aff", textDecoration: "none", border: `1px solid ${p.ai ? "rgba(245,158,11,0.3)" : "rgba(124,106,255,0.3)"}`, padding: "6px 14px", borderRadius: 6, transition: "background 0.2s" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                {p.linkLabel}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section id="learning" style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 04 — currently learning" title="Always Leveling Up" />
      <Reveal delay={60}>
        <div style={{ background: "#13131a", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "2rem" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>🧠</div>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.05rem", fontWeight: 700, color: "#f0eff8" }}>AI Engineering Track</div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: "#f59e0b", marginTop: 2 }}>Active — 2025 / 2026</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, overflow: "hidden" }}>
            {LEARNING.map((l, i) => (
              <div key={i} style={{ background: "#13131a", padding: "1.2rem 1.4rem", transition: "background 0.2s", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.background = "#1a1a24"}
                onMouseLeave={e => e.currentTarget.style.background = "#13131a"}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.88rem", fontWeight: 700, marginBottom: 4, color: "#f0eff8" }}>{l.title}</div>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.67rem", color: "#888899", lineHeight: 1.55 }}>{l.sub}</div>
                <SkillBar level={l.level} ai={true} delay={i * 100} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Education() {
  return (
    <section style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 05 — education" title="Academic Background" />
      <Reveal delay={60}>
        <div style={{ background: "#13131a", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "2.5rem", display: "flex", gap: "2rem", alignItems: "flex-start" }}>
          <div style={{ width: 56, height: 56, background: "rgba(124,106,255,0.12)", border: "1px solid rgba(124,106,255,0.25)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>🎓</div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: 4, color: "#f0eff8" }}>MCA in Computer Science</div>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.78rem", color: "#7c6aff", marginBottom: 8 }}>Banaras Hindu University (BHU) — Jun 2021 to Jul 2023</div>
            <div style={{ fontSize: "0.82rem", color: "#888899", lineHeight: 1.75 }}>Data Structures & Algorithms, DBMS, Web Programming, Java, Machine Learning, Cloud Computing, Networking, and Security.</div>
            <div style={{ display: "inline-block", fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: "#00d4aa", background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.2)", padding: "4px 12px", borderRadius: 4, marginTop: 10 }}>CGPA: 7.8 / 10.0</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const items = [
    { label: "EMAIL", val: "rajshivam691@gmail.com", href: "mailto:rajshivam691@gmail.com", color: "#7c6aff" },
    { label: "PHONE", val: "+91 88008 04205", href: "tel:+918800804205", color: "#00d4aa" },
    { label: "LINKEDIN", val: "linkedin.com/in/shivam", href: "#", color: "#ff6b6b" },
    { label: "GITHUB", val: "github.com/shivam", href: "#", color: "#888899" },
  ];
  return (
    <section id="contact" style={{ padding: "5rem 2.5rem" }}>
      <SectionHeader tag="// 06 — contact" title="Get in Touch" />
      <Reveal delay={60}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, overflow: "hidden" }}>
          {items.map((c, i) => (
            <a key={i} href={c.href} style={{ display: "flex", alignItems: "center", gap: 12, padding: "1.5rem 1.75rem", background: "#13131a", textDecoration: "none", color: "inherit", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#1a1a24"}
              onMouseLeave={e => e.currentTarget.style.background = "#13131a"}>
              <div style={{ width: 38, height: 38, borderRadius: 8, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: 8, height: 8, background: c.color, borderRadius: "50%" }} />
              </div>
              <div>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: "0.67rem", color: "#888899", letterSpacing: "0.06em" }}>{c.label}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#f0eff8", marginTop: 2 }}>{c.val}</div>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Divider() {
  return <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)", margin: "0 2.5rem" }} />;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("skills");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    NAV_LINKS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0eff8", fontFamily: "'Syne',sans-serif" }}>
      <Nav active={activeSection} />
      <Hero />
      <StatsRow />
      <Divider />
      <Skills />
      <Divider />
      <Experience />
      <Divider />
      <Projects />
      <Divider />
      <Learning />
      <Divider />
      <Education />
      <Divider />
      <Contact />
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "2rem 2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'DM Mono',monospace", fontSize: "0.72rem", color: "#888899" }}>
        <span>© 2026 Shivam Raj — All rights reserved</span>
        <span style={{ color: "#7c6aff" }}>Full Stack · Backend Focused · AI Builder</span>
      </footer>
    </div>
  );
}