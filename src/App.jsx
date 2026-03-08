import { useState, useEffect, useRef, useCallback } from "react";

const CYAN = "#00d4ff";
const CYAN_DIM = "#0891b2";
const BLUE = "#3b82f6";
const GREEN = "#10b981";
const AMBER = "#f59e0b";
const RED = "#ef4444";
const BG = "#0a0e17";
const BG2 = "#111827";
const TEXT = "#e2e8f0";
const TEXT2 = "#94a3b8";
const TEXT_DIM = "#475569";

const BOOT_LINES = [
  { text: "BIOS v3.2.1 — Tishaylan Systems Inc.", color: TEXT_DIM, delay: 0 },
  { text: "Memory check... 16384MB OK", color: TEXT_DIM, delay: 150 },
  { text: "> mounting /usr/tishaylan...", color: TEXT2, delay: 400 },
  { text: "> loading modules: [data_science, fintech, leadership, grit]", color: TEXT2, delay: 700 },
  { text: "> connecting to ambition.core...", color: TEXT2, delay: 1000 },
  { text: "> status: hungry.", color: AMBER, delay: 1300 },
  { text: "> portfolio.exe initialized.", color: GREEN, delay: 1600 },
  { text: "", color: TEXT, delay: 1900 },
];

const PROJECTS = [
  {
    pid: "001",
    name: "nori-app",
    status: "RUNNING",
    progress: 80,
    color: AMBER,
    description: "Financial app that analyses spending habits via Open Banking API and delivers psychological feedback on spending patterns. Flags anomaly transactions, recommends savings strategies for uni students, and features a Gen Z chatbot powered by the Claude API.",
    tech: ["Python", "Flask", "Claude API", "Open Banking API", "React", "PostgreSQL"],
    link: "https://github.com/tishaylan",
    featured: true,
  },
  {
    pid: "002",
    name: "finspo-bot",
    status: "COMPLETE",
    progress: 100,
    color: GREEN,
    description: "Financial home loan recommendation bot that analyses user profiles and market data to suggest optimal loan options for prospective homeowners.",
    tech: ["Python", "NLP", "Data Analysis"],
    link: "https://github.com/tishaylan",
  },
  {
    pid: "003",
    name: "entsoc-platform",
    status: "ACTIVE",
    progress: 65,
    color: CYAN,
    description: "Website and analytics platform for UNSW Entrepreneurial Society. Built and maintained the site, tracking engagement data across posts and interactions to maximise student reach.",
    tech: ["Web Dev", "Analytics", "Data Tracking"],
    link: "https://github.com/tishaylan",
  },
  {
    pid: "004",
    name: "datathon-projects",
    status: "COMPLETE",
    progress: 100,
    color: GREEN,
    description: "Competition and datathon projects involving real-world datasets, predictive modelling, and data-driven storytelling under time pressure.",
    tech: ["Python", "Pandas", "Scikit-learn", "Data Viz"],
    link: "https://github.com/tishaylan",
  },
];

const EXPERIENCE = [
  { hash: "a3f7c2e", date: "2025 – Present", role: "Director of IT", org: "UNSW Entrepreneurial Society", msg: "Build & maintain society website; track post engagement data to optimise student reach" },
  { hash: "b8d1a4f", date: "Sep – Nov 2025", role: "WIL Team Project", org: "UNSW × Canva", msg: "Led cross-disciplinary team solving real business problem; presented to Canva panel" },
  { hash: "c2e9f3b", date: "Oct 2025 – Present", role: "Retail Sales", org: "David Jones", msg: "High-quality customer service; consistently meeting sales targets in fast-paced retail" },
  { hash: "d5a8c1e", date: "Feb 2025 – Present", role: "Senior Volunteer", org: "UNSW Phil' / Sydney Children's Hospital", msg: "Raised $200+ for SCHF; promoted to lead volunteers during 24hr fundraiser" },
  { hash: "e7b3d2a", date: "Feb – May 2025", role: "Volunteer Tutor", org: "SHACK Tutoring (UNSW)", msg: "One-on-one maths tutoring for high school students; adapted methods to learning styles" },
];

const CV_DATA = {
  education: "Bachelor of Data Science & Decisions (Computational Data Science) — UNSW | WAM: 72",
  certifications: ["Dale Carnegie Generation.Next – GN1920 (2019)", "Working with Children Check (2024)", "Reddam House Waterfall, South Africa — Bachelor's Pass (2022)"],
};

const EASTER_EGGS = {
  whoami: () => `> A builder who hates failing...so he doesn't stop.`,
  "sudo hire tishaylan": () => {
    return `[sudo] password for recruiter: ********\n> Verifying credentials...\n> ✓ Permission granted.\n> Generating offer letter...\n> 📧 offer_letter.pdf sent to tishaylan@gmail.com\n> Welcome aboard.`;
  },
  nori: () => `> nori v0.8.0 — Financial wellness for students\n> Connects to your bank. Reads your spending psychology.\n> Flags anomalies. Chats like a friend. Saves like an advisor.\n> Status: In active development 🚀`,
  history: () => `  1  Born in South Africa\n  2  Moved to Sydney, Australia\n  3  Enrolled @ UNSW — Data Science & Decisions\n  4  Failed. Got back up. Failed again. Got back up faster.\n  5  Started building Nori\n  6  Became Director of IT @ EntSoc\n  7  Worked with Canva on industry project\n  8  You're reading this right now.\n  9  What comes next? Let's talk.`,
  fortune: () => {
    const quotes = [
      `"The master has failed more times than the beginner has tried."`,
      `"I didn't come this far to only come this far."`,
      `"Fall seven times, stand up eight."`,
      `"The best time to start was yesterday. The second best time is now."`,
      `"Comparison is the thief of joy, unless its your fire."`,
    ];
    return `> ${quotes[Math.floor(Math.random() * quotes.length)]}`;
  },
  matrix: () => `> Entering the Matrix...\n> ░▒▓█ WAKE UP, NEO █▓▒░\n> The Matrix has you.\n> Follow the white rabbit. 🐇\n> (or just scroll down and check out my projects)`,
  ls: () => `about.txt    projects/    experience.log    skills.conf\ncv.pdf       contact.sh   philosophy.txt    README.md`,
  "cat philosophy.txt": () => `> I hate failing. I've failed many times, even the same thing twice.\n> It hurts. But it makes me push harder.\n> I compare myself to others. Not ideal, but it drives me.\n> I'm responsible for my own journey.\n> If I don't own the rocky paths and create a steady flow,\n> nobody else will.\n>\n> — Tishaylan`,
  "cat readme.md": () => `> # tishaylan.dev\n> A terminal-themed portfolio that's more than a CV on a website.\n> Built with React. Designed to be explored.\n> Type 'help' to discover more.`,
  pwd: () => `/usr/tishaylan/portfolio`,
  date: () => `> ${new Date().toString()}`,
  echo: () => `> echo what? Try: echo "hire me"`,
  'echo "hire me"': () => `> hire me\n> (Glad you agree.)`,
  rm: () => `> rm: permission denied. You can't delete ambition.`,
  "rm -rf /": () => `> Nice try. This portfolio is indestructible. 💪`,
  exit: () => `> Why leave? There's more to explore.\n> Type 'help' to see what you're missing.`,
  neofetch: () => `\n  tishaylan@portfolio\n  ─────────────────────\n  OS:       Data Science & Decisions @ UNSW\n  Shell:    Python / SQL / R / C\n  Packages: Pandas, Scikit-learn, Flask, Git\n  Uptime:   3+ years building\n  WAM:      72\n  Role:     Director of IT @ EntSoc\n  Status:   Hungry. Always.\n`,
};

const CLI_HELP = `
Available commands:
  about        View about section
  projects     View projects
  experience   View experience
  skills       View skills
  cv           View CV / download resume
  contact      Get in touch
  clear        Clear terminal
  help         Show this message

Hidden commands exist. Explore.
Hint: try 'whoami', 'ls', or 'sudo hire tishaylan'
`;

/* ── Scanline overlay ── */
const Scanlines = () => (
  <div style={{
    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
    background: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)`,
    pointerEvents: "none", zIndex: 9998,
  }} />
);

/* ── Glow text ── */
const Glow = ({ children, color = CYAN, as: Tag = "span", style = {}, ...props }) => (
  <Tag style={{ color, textShadow: `0 0 10px ${color}44, 0 0 20px ${color}22`, ...style }} {...props}>{children}</Tag>
);

/* ── Typing animation ── */
const Typewriter = ({ text, speed = 40, delay = 0, onDone, style = {}, glowColor }) => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  useEffect(() => {
    if (!started) return;
    if (displayed.length < text.length) {
      const t = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed);
      return () => clearTimeout(t);
    } else if (onDone) onDone();
  }, [displayed, started, text, speed, onDone]);
  const s = { fontFamily: "'JetBrains Mono', monospace", ...style };
  if (glowColor) {
    s.color = glowColor;
    s.textShadow = `0 0 10px ${glowColor}44, 0 0 20px ${glowColor}22`;
  }
  return <span style={s}>{displayed}<span style={{ opacity: displayed.length < text.length ? 1 : 0, animation: "blink 1s step-end infinite" }}>▊</span></span>;
};

/* ── Progress bar ── */
const ProgressBar = ({ percent, color }) => {
  const filled = Math.round(percent / 10);
  const empty = 10 - filled;
  return (
    <span style={{ fontFamily: "'Fira Code', monospace" }}>
      <span style={{ color }}>[{"█".repeat(filled)}{"░".repeat(empty)}]</span>
      <span style={{ color: TEXT2, marginLeft: 8 }}>{percent}%</span>
    </span>
  );
};

/* ── Section wrapper with scroll animation ── */
const Section = ({ id, children, style = {} }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} style={{
      minHeight: "100vh", padding: "80px 24px", maxWidth: 900, margin: "0 auto",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
      transition: "opacity 0.8s ease, transform 0.8s ease", ...style,
    }}>
      {children}
    </section>
  );
};

const SectionHeader = ({ path }) => (
  <div style={{ marginBottom: 40, fontFamily: "'Fira Code', monospace" }}>
    <span style={{ color: TEXT_DIM }}>┌──(</span>
    <Glow>tishaylan</Glow>
    <span style={{ color: TEXT_DIM }}>)-[</span>
    <span style={{ color: TEXT2 }}>{path}</span>
    <span style={{ color: TEXT_DIM }}>]</span>
    <br />
    <span style={{ color: TEXT_DIM }}>└─$ </span>
    <Glow>cat</Glow>
    <span style={{ color: TEXT2 }}> section.md</span>
  </div>
);

/* ════════════════════ MAIN APP ════════════════════ */
export default function Portfolio() {
  const [bootDone, setBootDone] = useState(false);
  const [bootLines, setBootLines] = useState([]);
  const [showContent, setShowContent] = useState(false);
  const [cliOpen, setCliOpen] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCLIHistory] = useState([{ text: `Welcome to tishaylan.dev CLI. Type 'help' to get started.`, color: CYAN }]);
  const [expandedProject, setExpandedProject] = useState("001");
  const [showMobileNav, setShowMobileNav] = useState(false);
  const cliInputRef = useRef(null);
  const cliEndRef = useRef(null);
  const cmdHistoryRef = useRef([]);
  const cmdIndexRef = useRef(-1);

  /* Boot sequence */
  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setBootLines(prev => [...prev, line]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(() => setBootDone(true), 600);
          setTimeout(() => setShowContent(true), 1000);
        }
      }, line.delay);
    });
  }, []);

  /* CLI scroll to bottom */
  useEffect(() => {
    if (cliEndRef.current) cliEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [cliHistory]);

  /* Keyboard shortcut for CLI */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "`" && !e.target.closest("[data-cli-input]")) {
        e.preventDefault();
        setCliOpen(o => !o);
      }
      if (e.key === "Escape") setCliOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setCliOpen(false);
    setShowMobileNav(false);
  }, []);

  const handleCLI = useCallback((input) => {
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    cmdHistoryRef.current.unshift(cmd);
    cmdIndexRef.current = -1;

    const newLines = [{ text: `$ ${input}`, color: CYAN }];

    if (cmd === "help") {
      newLines.push({ text: CLI_HELP, color: TEXT2 });
    } else if (cmd === "clear") {
      setCLIHistory([]);
      return;
    } else if (["about", "projects", "experience", "skills", "cv", "contact"].includes(cmd)) {
      newLines.push({ text: `> Navigating to ${cmd}...`, color: GREEN });
      setTimeout(() => scrollTo(cmd), 300);
    } else if (EASTER_EGGS[cmd]) {
      const result = typeof EASTER_EGGS[cmd] === "function" ? EASTER_EGGS[cmd]() : EASTER_EGGS[cmd];
      newLines.push({ text: result, color: cmd === "sudo hire tishaylan" ? GREEN : cmd === "matrix" ? CYAN : TEXT });
    } else {
      newLines.push({ text: `command not found: ${cmd}. Type 'help' for available commands.`, color: RED });
    }
    setCLIHistory(prev => [...prev, ...newLines]);
  }, [scrollTo]);

  const handleCLIKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCLI(cliInput);
      setCliInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const hist = cmdHistoryRef.current;
      if (hist.length > 0) {
        const next = Math.min(cmdIndexRef.current + 1, hist.length - 1);
        cmdIndexRef.current = next;
        setCliInput(hist[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cmdIndexRef.current - 1;
      if (next < 0) { cmdIndexRef.current = -1; setCliInput(""); }
      else { cmdIndexRef.current = next; setCliInput(cmdHistoryRef.current[next]); }
    }
  };

  const navItems = ["about", "projects", "experience", "skills", "cv", "contact"];

  /* ── BOOT SCREEN ── */
  if (!bootDone) {
    return (
      <div style={{ background: BG, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <Scanlines />
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, maxWidth: 600, width: "100%" }}>
          {bootLines.map((line, i) => (
            <div key={i} style={{ color: line.color, marginBottom: 4, animation: "fadeIn 0.2s ease" }}>{line.text}</div>
          ))}
          <span style={{ color: CYAN, animation: "blink 1s step-end infinite" }}>▊</span>
        </div>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600&family=Fira+Code:wght@300;400;500;600&display=swap');
          @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { background: ${BG}; }
          ::selection { background: ${CYAN}33; color: ${CYAN}; }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ background: BG, color: TEXT, fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, lineHeight: 1.7, overflowX: "hidden" }}>
      <Scanlines />

      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600&family=Fira+Code:wght@300;400;500;600&display=swap');
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes glowPulse { 0%, 100% { text-shadow: 0 0 10px ${CYAN}44, 0 0 20px ${CYAN}22; } 50% { text-shadow: 0 0 20px ${CYAN}66, 0 0 40px ${CYAN}33; } }
        @keyframes scanMove { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }
        @keyframes flicker { 0%, 95%, 100% { opacity: 1; } 96% { opacity: 0.8; } 97% { opacity: 1; } 98% { opacity: 0.85; } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${BG}; overflow-x: hidden; }
        ::selection { background: ${CYAN}33; color: ${CYAN}; }
        html { scroll-behavior: smooth; }
        a { color: ${CYAN}; text-decoration: none; transition: all 0.2s; }
        a:hover { text-shadow: 0 0 10px ${CYAN}66; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${BG}; }
        ::-webkit-scrollbar-thumb { background: ${CYAN}33; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: ${CYAN}66; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-only { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>

      {/* ── NAV BAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: `${BG}ee`, backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${CYAN}15`, padding: "12px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        animation: showContent ? "fadeIn 0.6s ease" : "none",
        opacity: showContent ? 1 : 0,
      }}>
        <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16, cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ~/tishaylan
        </Glow>
        <div className="hide-mobile" style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {navItems.map(item => (
            <span key={item} onClick={() => scrollTo(item)} style={{
              color: TEXT2, cursor: "pointer", fontFamily: "'Fira Code', monospace", fontSize: 13,
              transition: "color 0.2s", letterSpacing: 0.5,
            }} onMouseEnter={e => { e.target.style.color = CYAN; }} onMouseLeave={e => { e.target.style.color = TEXT2; }}>
              ./{item}
            </span>
          ))}
          <span onClick={() => setCliOpen(o => !o)} style={{
            color: BG, background: CYAN, padding: "4px 12px", borderRadius: 2, cursor: "pointer",
            fontFamily: "'Fira Code', monospace", fontSize: 12, fontWeight: 600,
          }}>
            CLI ⌘
          </span>
        </div>
        {/* Mobile hamburger */}
        <div className="mobile-only" style={{ display: "none", gap: 12, alignItems: "center" }}>
          <span onClick={() => setCliOpen(o => !o)} style={{
            color: CYAN, fontSize: 18, cursor: "pointer", fontFamily: "'Fira Code', monospace",
          }}>{">"}_</span>
          <span onClick={() => setShowMobileNav(o => !o)} style={{
            color: CYAN, fontSize: 22, cursor: "pointer", padding: "0 4px",
          }}>
            {showMobileNav ? "✕" : "☰"}
          </span>
        </div>
      </nav>

      {/* Mobile nav dropdown */}
      {showMobileNav && (
        <div style={{
          position: "fixed", top: 52, left: 0, right: 0, zIndex: 99,
          background: `${BG}f5`, backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${CYAN}22`, padding: "16px 24px",
          display: "flex", flexDirection: "column", gap: 16,
          animation: "fadeIn 0.3s ease",
        }}>
          {navItems.map(item => (
            <span key={item} onClick={() => scrollTo(item)} style={{
              color: TEXT2, cursor: "pointer", fontFamily: "'Fira Code', monospace", fontSize: 15,
            }}>
              $ cd ./{item}
            </span>
          ))}
        </div>
      )}

      {/* ══════════ HERO ══════════ */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "120px 24px 80px", maxWidth: 900, margin: "0 auto",
        opacity: showContent ? 1 : 0, transition: "opacity 1s ease",
        animation: showContent ? "flicker 0.3s ease" : "none",
      }}>
        <div style={{ marginBottom: 16, fontFamily: "'Fira Code', monospace", fontSize: 13, color: TEXT_DIM }}>
          $ whoami
        </div>
        <h1 style={{
          fontFamily: "'JetBrains Mono', monospace", fontWeight: 700,
          fontSize: "clamp(36px, 7vw, 72px)", color: TEXT, lineHeight: 1.1, marginBottom: 24,
          animation: "glowPulse 4s ease infinite",
        }}>
          Tishaylan<br />
          <span style={{ color: CYAN }}>Gungudoo</span>
        </h1>
        {showContent && (
          <div style={{ fontSize: "clamp(14px, 2.5vw, 18px)", color: TEXT2, fontFamily: "'JetBrains Mono', monospace", marginBottom: 40 }}>
            <Typewriter
              text="Data Science @ UNSW · Director of IT @ EntSoc · Building Nori"
              speed={30}
              delay={400}
            />
          </div>
        )}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 40 }}>
          {[
            { label: "GitHub", href: "https://github.com/tishaylan" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/tishaylan" },
            { label: "Email", href: "mailto:tishaylan@gmail.com" },
          ].map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" style={{
              border: `1px solid ${CYAN}44`, padding: "8px 20px", borderRadius: 2,
              fontFamily: "'Fira Code', monospace", fontSize: 13, color: CYAN,
              transition: "all 0.3s", background: "transparent",
            }} onMouseEnter={e => { e.target.style.background = `${CYAN}15`; e.target.style.borderColor = CYAN; }}
               onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = `${CYAN}44`; }}>
              {link.label}
            </a>
          ))}
        </div>
        <div style={{ color: TEXT_DIM, fontFamily: "'Fira Code', monospace", fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ animation: "blink 1.5s ease infinite" }}>▼</span> scroll to explore · press <kbd style={{
            background: `${CYAN}15`, border: `1px solid ${CYAN}33`, padding: "2px 8px", borderRadius: 2, fontSize: 11,
          }}>`</kbd> for CLI
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <Section id="about">
        <SectionHeader path="~/about" />
        <div style={{ fontSize: "clamp(15px, 2vw, 17px)", color: TEXT, maxWidth: 700 }}>
          <p style={{ marginBottom: 20 }}>
            I'm a Data Science student at UNSW who builds things that solve real problems. Not because it looks good on a resume but because I can't sit still when I see a gap I can fill.
          </p>
          <p style={{ marginBottom: 20 }}>
            I've failed more times than I'd like to admit. Same mistakes, twice sometimes. But every failure is just data and I'm pretty good at finding patterns in data.
          </p>
          <p style={{ marginBottom: 20, color: CYAN, fontFamily: "'JetBrains Mono', monospace", borderLeft: `2px solid ${CYAN}44`, paddingLeft: 16 }}>
            I'm responsible for my own journey. If I don't own the rocky paths and create a steady flow, nobody else will.
          </p>
          <p style={{ color: TEXT2 }}>
            Currently directing IT at UNSW's Entrepreneurial Society, building a fintech app called Nori, and constantly finding new ways to stretch what I know.
          </p>
        </div>
      </Section>

      {/* ══════════ PROJECTS ══════════ */}
      <Section id="projects">
        <SectionHeader path="~/projects" />
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: TEXT_DIM, marginBottom: 24 }}>
          $ ps aux --sort=-priority
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PROJECTS.map(p => (
            <div key={p.pid} style={{
              background: expandedProject === p.pid ? `${BG2}` : "transparent",
              border: `1px solid ${expandedProject === p.pid ? `${p.color}44` : `${TEXT_DIM}22`}`,
              borderRadius: 4, overflow: "hidden", transition: "all 0.3s", cursor: "pointer",
            }} onClick={() => setExpandedProject(expandedProject === p.pid ? null : p.pid)}>
              {/* Process row */}
              <div style={{
                padding: "14px 20px", display: "flex", alignItems: "center", gap: 16,
                fontFamily: "'Fira Code', monospace", fontSize: 13, flexWrap: "wrap",
              }}>
                <span style={{ color: TEXT_DIM, minWidth: 50 }}>PID {p.pid}</span>
                <span style={{ color: TEXT, fontWeight: 600, minWidth: 140 }}>{p.name}</span>
                <span style={{
                  color: p.color, fontSize: 11, fontWeight: 600,
                  background: `${p.color}15`, padding: "2px 8px", borderRadius: 2, minWidth: 80, textAlign: "center",
                }}>{p.status}</span>
                <ProgressBar percent={p.progress} color={p.color} />
                {p.featured && <span style={{ color: AMBER, fontSize: 11 }}>★ FEATURED</span>}
              </div>
              {/* Expanded detail */}
              {expandedProject === p.pid && (
                <div style={{
                  padding: "0 20px 20px", borderTop: `1px solid ${TEXT_DIM}15`,
                  animation: "fadeIn 0.3s ease",
                }}>
                  <p style={{ color: TEXT2, marginTop: 16, marginBottom: 16, lineHeight: 1.7, fontSize: 14 }}>{p.description}</p>
                  <div style={{ marginBottom: 16 }}>
                    <span style={{ color: TEXT_DIM, fontFamily: "'Fira Code', monospace", fontSize: 12 }}>dependencies: </span>
                    <span style={{ display: "inline-flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                      {p.tech.map(t => (
                        <span key={t} style={{
                          background: `${CYAN}11`, border: `1px solid ${CYAN}22`, color: CYAN,
                          padding: "2px 10px", borderRadius: 2, fontSize: 12, fontFamily: "'Fira Code', monospace",
                        }}>{t}</span>
                      ))}
                    </span>
                  </div>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{
                    fontFamily: "'Fira Code', monospace", fontSize: 12, color: CYAN,
                  }}>
                    → view on GitHub
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ══════════ EXPERIENCE ══════════ */}
      <Section id="experience">
        <SectionHeader path="~/experience" />
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: TEXT_DIM, marginBottom: 24 }}>
          $ git log --oneline --graph
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {EXPERIENCE.map((exp, i) => (
            <div key={exp.hash} style={{ display: "flex", gap: 16, position: "relative", paddingBottom: 32 }}>
              {/* Timeline line */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 20 }}>
                <div style={{
                  width: 12, height: 12, borderRadius: "50%", background: i === 0 ? CYAN : `${CYAN}44`,
                  border: `2px solid ${CYAN}`, flexShrink: 0, marginTop: 4,
                  boxShadow: i === 0 ? `0 0 10px ${CYAN}44` : "none",
                }} />
                {i < EXPERIENCE.length - 1 && (
                  <div style={{ width: 1, flexGrow: 1, background: `${CYAN}22`, marginTop: 4 }} />
                )}
              </div>
              {/* Content */}
              <div style={{ paddingBottom: 8, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap", marginBottom: 4 }}>
                  <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: AMBER }}>{exp.hash}</span>
                  <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: TEXT_DIM }}>{exp.date}</span>
                </div>
                <div style={{ fontWeight: 600, color: TEXT, fontSize: 15, marginBottom: 2 }}>
                  {exp.role} <span style={{ color: CYAN }}>@ {exp.org}</span>
                </div>
                <div style={{ color: TEXT2, fontSize: 14 }}>{exp.msg}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ══════════ SKILLS ══════════ */}
      <Section id="skills">
        <SectionHeader path="~/skills" />
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: TEXT_DIM, marginBottom: 24 }}>
          $ neofetch
        </div>
        <div style={{
          background: BG2, border: `1px solid ${CYAN}22`, borderRadius: 4, padding: "32px 28px",
          fontFamily: "'Fira Code', monospace", fontSize: "clamp(12px, 1.8vw, 14px)",
          display: "flex", gap: 40, flexWrap: "wrap", alignItems: "flex-start",
        }}>
          {/* ASCII art side */}
          <pre style={{ color: CYAN, fontSize: "clamp(8px, 1.2vw, 11px)", lineHeight: 1.3, flexShrink: 0, textShadow: `0 0 10px ${CYAN}33` }}>{`
  ████████╗ ██████╗ 
  ╚══██╔══╝██╔════╝ 
     ██║   ██║  ███╗
     ██║   ██║   ██║
     ██║   ╚██████╔╝
     ╚═╝    ╚═════╝ 
          `}</pre>
          <div style={{ flex: 1, minWidth: 250 }}>
            <div style={{ color: CYAN, fontWeight: 700, marginBottom: 4 }}>tishaylan@portfolio</div>
            <div style={{ color: CYAN, marginBottom: 12 }}>─────────────────────────</div>
            {[
              ["OS", "Data Science & Decisions @ UNSW"],
              ["Role", "Director of IT @ EntSoc"],
              ["Languages", "Python · SQL · R · C"],
              ["Data", "Pandas · Scikit-learn · Jupyter · Excel"],
              ["Tools", "Git/GitHub · Flask · VS Code"],
              ["Soft Skills", "Leadership · Communication · Adaptability"],
              ["Uptime", "3+ years building & learning"],
              ["WAM", "72"],
              ["Status", "Hungry. Always."],
            ].map(([key, val]) => (
              <div key={key} style={{ marginBottom: 4, display: "flex", gap: 8 }}>
                <span style={{ color: CYAN, fontWeight: 600, minWidth: 110 }}>{key}:</span>
                <span style={{ color: key === "Status" ? AMBER : TEXT2 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════ CV ══════════ */}
      <Section id="cv">
        <SectionHeader path="~/cv" />
        <div style={{
          background: BG2, border: `1px solid ${CYAN}22`, borderRadius: 4, padding: "32px 28px",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          {/* Header */}
          <div style={{ borderBottom: `1px solid ${CYAN}22`, paddingBottom: 20, marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 24, color: TEXT, fontWeight: 700 }}>
              TISHAYLAN GUNGUDOO
            </h2>
            <div style={{ color: TEXT2, fontSize: 13, marginTop: 8, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span> +61 480 645 984</span>
              <span> tishaylan@gmail.com</span>
              <span> Sydney, NSW</span>
            </div>
            <div style={{ color: TEXT2, fontSize: 13, marginTop: 4, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="https://www.linkedin.com/in/tishaylan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/tishaylan" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## SUMMARY
            </Glow>
            <p style={{ color: TEXT2, fontSize: 14, marginTop: 8 }}>
              Data Science student with strong analytical skills and hands-on experience in industry projects. Interests span AI, fintech, consulting, and cybersecurity. Experienced in applying data-driven thinking to real-world problems. Adaptable, proactive, and committed to delivering impactful solutions.
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## EDUCATION
            </Glow>
            <div style={{ marginTop: 8 }}>
              <div style={{ color: TEXT, fontWeight: 600, fontSize: 14 }}>Bachelor of Data Science and Decisions</div>
              <div style={{ color: TEXT2, fontSize: 13 }}>Major: Computational Data Science — UNSW | WAM: 72 | Current</div>
            </div>
          </div>

          {/* Experience */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## EXPERIENCE
            </Glow>
            {[
              { title: "Director of IT — UNSW Entrepreneurial Society", date: "2025 – Present", points: ["Build and maintain society website", "Track engagement data to optimise student reach"] },
              { title: "WIL Team Project — UNSW × Canva", date: "Sep – Nov 2025", points: ["Cross-disciplinary team of five solving real business problem", "Led project planning and presented findings to Canva panel"] },
              { title: "Retail Sales — David Jones", date: "Oct 2025 – Present", points: ["High-quality customer service; consistently meeting sales targets"] },
            ].map(exp => (
              <div key={exp.title} style={{ marginTop: 16 }}>
                <div style={{ color: TEXT, fontWeight: 600, fontSize: 14 }}>{exp.title}</div>
                <div style={{ color: TEXT_DIM, fontSize: 12, marginBottom: 4 }}>{exp.date}</div>
                {exp.points.map((p, i) => (
                  <div key={i} style={{ color: TEXT2, fontSize: 13, paddingLeft: 12 }}>
                    <span style={{ color: CYAN }}>→</span> {p}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## SKILLS
            </Glow>
            <div style={{ marginTop: 8, color: TEXT2, fontSize: 13 }}>
              <div><span style={{ color: CYAN }}>Data & Analysis:</span> Python, SQL, R, Excel, Data Visualization</div>
              <div><span style={{ color: CYAN }}>Programming:</span> Python, C</div>
              <div><span style={{ color: CYAN }}>Tools:</span> Git/GitHub, Jupyter Notebook, Flask</div>
              <div><span style={{ color: CYAN }}>Strengths:</span> Leadership, Communication, Adaptability, Problem-Solving</div>
            </div>
          </div>

          {/* Certifications */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## CERTIFICATIONS
            </Glow>
            <div style={{ marginTop: 8, color: TEXT2, fontSize: 13 }}>
              {CV_DATA.certifications.map((c, i) => (
                <div key={i}><span style={{ color: TEXT_DIM }}>→</span> {c}</div>
              ))}
            </div>
          </div>

          {/* Volunteering */}
          <div style={{ marginBottom: 24 }}>
            <Glow style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
              ## VOLUNTEERING
            </Glow>
            {[
              { title: "Senior Volunteer — UNSW Phil' / Sydney Children's Hospital Foundation", date: "Feb 2025 – Present", points: ["Raised $200+ for SCHF through fundraising initiatives", "Led volunteer team during 24-hour fundraising event"] },
              { title: "Volunteer Tutor — SHACK Tutoring (UNSW)", date: "Feb – May 2025", points: ["One-on-one maths tutoring for high school students", "Adapted teaching methods to suit different learning styles"] },
            ].map(v => (
              <div key={v.title} style={{ marginTop: 16 }}>
                <div style={{ color: TEXT, fontWeight: 600, fontSize: 14 }}>{v.title}</div>
                <div style={{ color: TEXT_DIM, fontSize: 12, marginBottom: 4 }}>{v.date}</div>
                {v.points.map((p, i) => (
                  <div key={i} style={{ color: TEXT2, fontSize: 13, paddingLeft: 12 }}>
                    <span style={{ color: CYAN }}>→</span> {p}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Download button */}
          <div style={{ borderTop: `1px solid ${CYAN}22`, paddingTop: 20 }}>
            <a href="/TISHAYLAN_GUNGUDOO_-_CV_2025.pdf" download style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: CYAN, color: BG, padding: "10px 24px", borderRadius: 2,
              fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700,
              textDecoration: "none", transition: "all 0.3s",
            }} onMouseEnter={e => { e.target.style.boxShadow = `0 0 20px ${CYAN}44`; }}
               onMouseLeave={e => { e.target.style.boxShadow = "none"; }}>
              ⬇ Download CV (PDF)
            </a>
          </div>
        </div>
      </Section>

      {/* ══════════ CONTACT ══════════ */}
      <Section id="contact" style={{ minHeight: "60vh" }}>
        <SectionHeader path="~/contact" />
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 14, color: TEXT2, marginBottom: 32 }}>
          <div style={{ color: TEXT_DIM, marginBottom: 4 }}>$ ssh connect@tishaylan.dev</div>
          <div style={{ color: GREEN }}>{">"} Connection established.</div>
          <div style={{ color: GREEN }}>{">"} Ready to receive messages.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 500 }}>
          {[
            { label: "Email", value: "tishaylan@gmail.com", href: "mailto:tishaylan@gmail.com", icon: "📧" },
            { label: "LinkedIn", value: "linkedin.com/in/tishaylan", href: "https://www.linkedin.com/in/tishaylan", icon: "🔗" },
            { label: "GitHub", value: "github.com/tishaylan", href: "https://github.com/tishaylan", icon: "💻" },
            { label: "Phone", value: "+61 480 645 984", href: "tel:+61480645984", icon: "📱" },
          ].map(item => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: 16, padding: "16px 20px",
              background: BG2, border: `1px solid ${TEXT_DIM}22`, borderRadius: 4,
              textDecoration: "none", transition: "all 0.3s",
            }} onMouseEnter={e => { e.currentTarget.style.borderColor = `${CYAN}44`; e.currentTarget.style.background = `${CYAN}08`; }}
               onMouseLeave={e => { e.currentTarget.style.borderColor = `${TEXT_DIM}22`; e.currentTarget.style.background = BG2; }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: TEXT_DIM, marginBottom: 2 }}>{item.label}</div>
                <div style={{ color: CYAN, fontSize: 14 }}>{item.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 80, paddingTop: 24, borderTop: `1px solid ${TEXT_DIM}15`,
          fontFamily: "'Fira Code', monospace", fontSize: 12, color: TEXT_DIM, textAlign: "center",
        }}>
          Built with grit, caffeine, and a refusal to settle. © 2025 Tishaylan Gungudoo
          <br />
          <span style={{ fontSize: 11, color: `${TEXT_DIM}88` }}>Press ` to open CLI · Type 'help' for commands</span>
        </div>
      </Section>

      {/* ══════════ CLI OVERLAY ══════════ */}
      {cliOpen && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
          height: "clamp(250px, 40vh, 400px)",
          background: `${BG}f8`, backdropFilter: "blur(16px)",
          borderTop: `2px solid ${CYAN}44`, display: "flex", flexDirection: "column",
          animation: "slideUp 0.3s ease",
          fontFamily: "'Fira Code', monospace",
        }}>
          {/* CLI header */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "8px 16px", borderBottom: `1px solid ${CYAN}15`, flexShrink: 0,
          }}>
            <span style={{ color: CYAN, fontSize: 12, fontWeight: 600 }}>tishaylan@portfolio:~$</span>
            <span onClick={() => setCliOpen(false)} style={{
              color: TEXT_DIM, cursor: "pointer", fontSize: 14, padding: "2px 8px",
              transition: "color 0.2s",
            }} onMouseEnter={e => { e.target.style.color = RED; }}
               onMouseLeave={e => { e.target.style.color = TEXT_DIM; }}>✕ ESC</span>
          </div>
          {/* CLI output */}
          <div style={{
            flex: 1, overflowY: "auto", padding: "12px 16px", fontSize: 13, lineHeight: 1.6,
          }}>
            {cliHistory.map((line, i) => (
              <div key={i} style={{ color: line.color, whiteSpace: "pre-wrap", marginBottom: 4 }}>{line.text}</div>
            ))}
            <div ref={cliEndRef} />
          </div>
          {/* CLI input */}
          <div style={{
            display: "flex", alignItems: "center", padding: "8px 16px",
            borderTop: `1px solid ${CYAN}15`, flexShrink: 0,
          }}>
            <span style={{ color: CYAN, marginRight: 8, fontSize: 13 }}>$</span>
            <input
              data-cli-input
              ref={cliInputRef}
              value={cliInput}
              onChange={e => setCliInput(e.target.value)}
              onKeyDown={handleCLIKeyDown}
              autoFocus
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                color: TEXT, fontFamily: "'Fira Code', monospace", fontSize: 13,
                caretColor: CYAN,
              }}
              placeholder="type a command..."
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>
      )}

      {/* ── CLI toggle button (fixed, always visible) ── */}
      {!cliOpen && (
        <div onClick={() => setCliOpen(true)} style={{
          position: "fixed", bottom: 20, right: 20, zIndex: 9990,
          background: BG2, border: `1px solid ${CYAN}44`, borderRadius: 4,
          padding: "10px 16px", cursor: "pointer", transition: "all 0.3s",
          fontFamily: "'Fira Code', monospace", fontSize: 12, color: CYAN,
          boxShadow: `0 0 20px ${BG}`,
        }} onMouseEnter={e => { e.currentTarget.style.borderColor = CYAN; e.currentTarget.style.boxShadow = `0 0 15px ${CYAN}22`; }}
           onMouseLeave={e => { e.currentTarget.style.borderColor = `${CYAN}44`; e.currentTarget.style.boxShadow = `0 0 20px ${BG}`; }}>
          {">"}_  CLI
        </div>
      )}
    </div>
  );
}
