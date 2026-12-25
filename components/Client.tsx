"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import portrait from "../images/My img.png";

export function ThemeToggle() {
  const [t, setT] = useState("dark");
  useEffect(() => setT(document.documentElement.dataset.theme || "dark"), []);
  const flip = () => {
    const n = t === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch {}
    setT(n);
  };
  return (
    <button className="toggle" onClick={flip} aria-label={`Switch to ${t === "dark" ? "light" : "dark"} mode`} title="Toggle theme">
      <span className="knob">{t === "dark" ? "☾" : "☀"}</span>
    </button>
  );
}

export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const id = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % words.length); }
    }, !del && n === w.length ? 1400 : del ? 30 : 60);
    return () => clearTimeout(id);
  }, [n, del, i, words]);
  return <span className="typed">{words[i].slice(0, n)}<i className="caret" /></span>;
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`spot ${className}`} onMouseMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }}>{children}</div>
  );
}

export function Nav({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState("home"), [p, setP] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    items.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    const sc = () => setP(scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    addEventListener("scroll", sc, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", sc); };
  }, [items]);
  return (
    <header className="nav">
      <a href="#home" className="logo">ng<span>.</span>dev</a>
      <nav>{items.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>)}</nav>
      <ThemeToggle />
      <div className="bar" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}

const profileRounds = [
  { question: "My favourite DSA topics?", answers: ["Graphs", "Trees", "Dynamic Programming"] },
  { question: "Technologies I love working with?", answers: ["Python", "C++", "React.JS"] },
  { question: "Things I enjoy building?", answers: ["Agentic AI", "Backend Systems", "Full Stack Apps"] },
  { question: "Outside the world of code?", answers: ["Leadership", "Marketing", "Public Speaking"] },
];
const medals = ["🥇", "🥈", "🥉"];
const places = ["1st", "2nd", "3rd"];

export function ProfileCard() {
  const [round, setRound] = useState(0);
  useEffect(() => {
    const timer = window.setTimeout(() => setRound((current) => (current + 1) % profileRounds.length), 4800);
    return () => window.clearTimeout(timer);
  }, [round]);
  const current = profileRounds[round];
  return (
    <div className="profile-card">
      <div className="profile-portrait">
        <Image src={portrait} alt="Nitya Gupta" fill priority sizes="(max-width: 820px) 280px, 220px" />
      </div>
      <aside className="profile-panel" aria-label="Personal highlights">
        <div className="profile-card-head">
          <span className="profile-eyebrow"><i aria-hidden="true" />QUICK PICKS</span>
          <span className="profile-count"><b>{String(round + 1).padStart(2, "0")}</b><span>/</span>{String(profileRounds.length).padStart(2, "0")}</span>
        </div>
        <div className="profile-round" key={round}>
          <h2 className="profile-question">{current.question}</h2>
          <ol className="profile-ranks">
            {current.answers.map((answer, index) => (
              <li key={answer} className="profile-rank">
                <span className="profile-medal" aria-hidden="true">{medals[index]}</span>
                <span className="profile-rank-place">{places[index]}</span>
                <span className="profile-answer">{answer}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="profile-controls">
          <div className="profile-dots" role="group" aria-label="Choose a quick pick">
            {profileRounds.map((item, index) => (
              <button
                key={item.question}
                type="button"
                className={`profile-dot${round === index ? " is-active" : ""}`}
                aria-label={`Show quick pick ${index + 1}: ${item.question}`}
                aria-current={round === index ? "step" : undefined}
                onClick={() => setRound(index)}
              />
            ))}
          </div>
          <div className="profile-arrows">
            <button type="button" className="profile-arrow" aria-label="Previous quick pick" onClick={() => setRound((current) => (current + profileRounds.length - 1) % profileRounds.length)}>
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m12.5 4.5-5.5 5.5 5.5 5.5" /></svg>
            </button>
            <button type="button" className="profile-arrow" aria-label="Next quick pick" onClick={() => setRound((current) => (current + 1) % profileRounds.length)}>
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" /></svg>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
