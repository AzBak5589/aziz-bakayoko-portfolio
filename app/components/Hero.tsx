"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../providers/LanguageProvider";

const lineColors = [
  "var(--text-dim)",
  "var(--text)",
  "var(--green)",
  "var(--text)",
  "var(--cyan)",
  "var(--text)",
  "var(--orange)",
  "var(--text-dim)",
];

export default function Hero() {
  const { t } = useLanguage();
  const [displayed, setDisplayed] = useState<number[]>([]);
  const [cursor, setCursor] = useState(true);
  const lines = t.hero.codeLines;

  useEffect(() => {
    setDisplayed([]);
    lines.forEach((_, i) => {
      setTimeout(() => setDisplayed((d) => [...d, i]), i * 180);
    });
    const blink = setInterval(() => setCursor((c) => !c), 530);
    return () => clearInterval(blink);
  }, [lines]);

  return (
    <section id="about" className="grid-bg hero-section">
      <div className="hero-glow hero-glow--green" />
      <div className="hero-glow hero-glow--cyan" />

      <div className="page-container hero-grid">
        <div>
          <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <span className="mono" style={{ color: "var(--green)", fontSize: "clamp(11px, 2.5vw, 13px)" }}>
              {t.hero.available}
            </span>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--green)",
                display: "inline-block",
                boxShadow: "0 0 8px var(--green)",
                animation: "pulse 2s infinite",
              }}
            />
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "0.5rem" }}>
            Aziz
            <br />
            <span style={{ color: "var(--green)" }} className="glow-green">
              Bakayoko
            </span>
          </h1>
          <p style={{ fontSize: "clamp(1rem, 3vw, 1.1rem)", color: "var(--text-dim)", marginBottom: "0.5rem", fontWeight: 600 }}>
            {t.hero.subtitle}
          </p>
          <p
            style={{
              fontSize: "clamp(0.8rem, 2.5vw, 0.9rem)",
              color: "var(--text-muted)",
              marginBottom: "2rem",
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            {t.hero.location}
          </p>
          <p style={{ color: "var(--text-dim)", lineHeight: 1.8, marginBottom: "2.5rem", maxWidth: 480 }}>
            {t.profile.bio}
          </p>
          <div className="hero-actions" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#contact" className="btn-primary">
              {t.hero.hireMe}
            </a>
            <a href="#projects" className="btn-outline">
              {t.hero.viewWork}
            </a>
          </div>
        </div>

        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,255,136,0.05)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              background: "var(--bg2)",
              borderBottom: "1px solid var(--border)",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
            <span className="mono" style={{ marginLeft: 12, color: "var(--text-muted)", fontSize: "12px" }}>
              profile.ts
            </span>
          </div>
          <div
            style={{
              padding: "clamp(1rem, 3vw, 1.5rem)",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "clamp(11px, 2.5vw, 13px)",
              lineHeight: 2,
              overflowX: "auto",
            }}
          >
            {lines.map((text, i) => (
              <div
                key={`${i}-${text}`}
                style={{
                  color: lineColors[i] ?? "var(--text)",
                  opacity: displayed.includes(i) ? 1 : 0,
                  transition: "opacity 0.2s",
                  display: "flex",
                  minWidth: "min-content",
                }}
              >
                <span style={{ color: "var(--border2)", width: "1.75rem", userSelect: "none", flexShrink: 0 }}>
                  {i + 1}
                </span>
                <span style={{ wordBreak: "break-word" }}>{text}</span>
                {i === lines.length - 1 && displayed.includes(i) && (
                  <span style={{ color: "var(--green)", opacity: cursor ? 1 : 0 }}>█</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
}
