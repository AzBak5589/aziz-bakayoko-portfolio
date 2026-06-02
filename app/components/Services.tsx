"use client";
import { SectionHeader } from "./Skills";
import { useLanguage } from "../providers/LanguageProvider";

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-y section-y--alt">
      <div className="page-container">
        <SectionHeader label="05" title={t.sections.services} />
        <p style={{ color: "var(--text-dim)", marginBottom: "3rem", maxWidth: 540, lineHeight: 1.8 }}>
          {t.servicesIntro}
        </p>

        <div className="services-grid">
          {t.services.map((s, i) => (
            <div key={i} className="card" style={{ padding: "2rem", position: "relative", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background:
                    i % 2 === 0
                      ? "linear-gradient(90deg, var(--green), transparent)"
                      : "linear-gradient(90deg, var(--cyan), transparent)",
                }}
              />
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>{s.title}</h3>
              <p style={{ color: "var(--text-dim)", fontSize: "0.88rem", lineHeight: 1.7 }}>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
