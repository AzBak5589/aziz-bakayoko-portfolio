"use client";
import { useLanguage } from "../providers/LanguageProvider";
import { SectionHeader } from "./Skills";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-y section-y--alt">
      <div className="page-container">
        <SectionHeader label="03" title={t.sections.experience} />

        <div style={{ position: "relative" }}>
          <div className="experience-timeline-line" />

          <div className="experience-list">
            {t.experiences.map((exp, i) => (
              <div key={i} style={{ position: "relative" }}>
                <div
                  className="experience-dot"
                  style={{
                    position: "absolute",
                    top: "6px",
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: exp.type === "current" ? "var(--green)" : "var(--border2)",
                    border: `2px solid ${exp.type === "current" ? "var(--green)" : "var(--border)"}`,
                    boxShadow: exp.type === "current" ? "0 0 12px var(--green)" : "none",
                  }}
                />

                <div className="card" style={{ padding: "clamp(1.25rem, 4vw, 2rem)" }}>
                  <div className="experience-card-header">
                    <div>
                      <h3 style={{ fontSize: "clamp(1.05rem, 3vw, 1.2rem)", fontWeight: 700, marginBottom: "0.2rem" }}>
                        {exp.role}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        <span style={{ color: "var(--green)", fontWeight: 600 }}>{exp.company}</span>
                        {exp.type === "current" && <span className="tag tag-green">{t.tags.current}</span>}
                      </div>
                    </div>
                    <div>
                      <div className="mono" style={{ color: "var(--text-muted)", fontSize: "12px" }}>
                        {exp.period}
                      </div>
                      <div className="mono" style={{ color: "var(--text-muted)", fontSize: "11px" }}>
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {exp.highlights.map((h, j) => (
                      <li key={j} style={{ display: "flex", gap: "10px", color: "var(--text-dim)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                        <span className="mono" style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }}>
                          ▸
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
