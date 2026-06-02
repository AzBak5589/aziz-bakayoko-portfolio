"use client";
import { SectionHeader } from "./Skills";
import { useState } from "react";
import { useLanguage } from "../providers/LanguageProvider";
import type { ProjectType } from "../i18n/types";

const typeColors: Record<string, string> = {
  fintech: "var(--green)",
  platform: "var(--cyan)",
  ai: "var(--purple)",
  compliance: "#f59e0b",
  infra: "var(--orange)",
  enterprise: "#64748b",
};

const filterKeys = ["all", "fintech", "platform", "ai", "infra", "compliance", "enterprise"] as const;

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<(typeof filterKeys)[number]>("all");
  const filtered =
    filter === "all" ? t.projects : t.projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="section-y">
      <div className="page-container">
        <SectionHeader label="04" title={t.sections.projects} />

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {filterKeys.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "12px",
                padding: "6px 16px",
                borderRadius: "4px",
                border: `1px solid ${filter === f ? "var(--green)" : "var(--border)"}`,
                background: filter === f ? "rgba(0,255,136,0.1)" : "transparent",
                color: filter === f ? "var(--green)" : "var(--text-muted)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {t.projectFilters[f]}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((p, i) => {
            const color = typeColors[p.type] || "var(--text-dim)";
            const typeLabel = t.projectFilters[p.type as ProjectType];
            return (
              <div key={i} className="card" style={{ padding: "1.8rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "8px",
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ color, fontSize: "16px" }}>{"</>"}</span>
                  </div>
                  <span className="tag" style={{ borderColor: `${color}40`, color }}>
                    {typeLabel}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>{p.name}</h3>
                  <p style={{ color: "var(--text-dim)", fontSize: "0.88rem", lineHeight: 1.7 }}>{p.description}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
                  {p.stack.map((s) => (
                    <span key={s} className="tag" style={{ fontSize: "10px" }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
