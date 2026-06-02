"use client";
import { skills } from "../data";
import { useLanguage } from "../providers/LanguageProvider";
import type { SkillCategoryKey } from "../i18n/types";

const categoryKeys: SkillCategoryKey[] = [
  "backend",
  "frontend",
  "databases",
  "devops",
  "tools",
  "finance",
];

const categoryColors: Record<SkillCategoryKey, string> = {
  backend: "var(--green)",
  frontend: "var(--cyan)",
  databases: "var(--orange)",
  devops: "var(--purple)",
  tools: "var(--text-dim)",
  finance: "#f59e0b",
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-y">
      <div className="page-container">
        <SectionHeader label="02" title={t.sections.skills} />

        <div className="skills-grid">
          {categoryKeys.map((key) => (
            <div key={key} className="card" style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.2rem" }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: categoryColors[key],
                    boxShadow: `0 0 8px ${categoryColors[key]}`,
                  }}
                />
                <span className="mono" style={{ color: categoryColors[key], fontSize: "12px", fontWeight: 600 }}>
                  {t.skills.categories[key]}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {skills[key].map((s) => (
                  <span key={s} className="tag" style={{ borderColor: `${categoryColors[key]}33`, color: categoryColors[key] }}>
                    {s}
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

export function SectionHeader({ label, title }: { label: string; title: string }) {
  const { t } = useLanguage();

  return (
    <div style={{ marginBottom: "3rem" }}>
      <span className="mono" style={{ color: "var(--text-muted)", fontSize: "12px" }}>
        {t.sections.sectionComment} {label}
      </span>
      <h2 style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)", fontWeight: 800, marginTop: "0.3rem" }}>
        <span style={{ color: "var(--green)" }}>{"<"}</span>
        {title}
        <span style={{ color: "var(--green)" }}>{">"}</span>
      </h2>
    </div>
  );
}
