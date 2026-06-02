"use client";
import { useState } from "react";
import { SectionHeader } from "./Skills";
import { useLanguage } from "../providers/LanguageProvider";
import { contactEmail } from "../data";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const c = t.contact;

  const handleSubmit = () => {
    const { name, email, subject, message } = form;
    if (!name || !email || !message) return;
    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject || c.emailSubject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const infoRows = [
    { label: c.labels.email, value: contactEmail, href: `mailto:${contactEmail}` },
    { label: c.labels.location, value: c.location, href: "#" },
    { label: c.labels.availability, value: c.availability, href: "#" },
    { label: c.labels.phone, value: "+225 01 41 15 25 44", href: "tel:+2250141152544" },
  ];

  return (
    <section id="contact" className="section-y">
      <div className="page-container" style={{ maxWidth: 900 }}>
        <SectionHeader label="06" title={t.sections.contact} />

        <div className="contact-grid">
          <div>
            <h3 style={{ fontSize: "clamp(1.25rem, 4vw, 1.5rem)", fontWeight: 700, marginBottom: "1rem" }}>
              {c.heading}
              <br />
              <span style={{ color: "var(--green)" }}>{c.headingHighlight}</span>
            </h3>
            <p style={{ color: "var(--text-dim)", lineHeight: 1.8, marginBottom: "2rem" }}>{c.intro}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {infoRows.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    alignItems: "flex-start",
                  }}
                  className="contact-info-row"
                >
                  <span className="mono" style={{ color: "var(--green)", fontSize: "11px" }}>
                    {item.label}:
                  </span>
                  <a
                    href={item.href}
                    style={{ color: "var(--text-dim)", fontSize: "0.9rem", textDecoration: "none", wordBreak: "break-word" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
                  >
                    {item.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: "clamp(1.25rem, 4vw, 2rem)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{ color: "var(--green)", fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
                <p className="mono" style={{ color: "var(--green)" }}>
                  {c.form.sentTitle}
                </p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
                  {c.form.sentHint}
                </p>
                <button onClick={() => setSent(false)} className="btn-outline" style={{ marginTop: "1.5rem" }}>
                  {c.form.sendAnother}
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                {(
                  [
                    { key: "name", label: c.form.name, type: "text", placeholder: c.form.namePlaceholder },
                    { key: "email", label: c.form.email, type: "email", placeholder: c.form.emailPlaceholder },
                    { key: "subject", label: c.form.subject, type: "text", placeholder: c.form.subjectPlaceholder },
                  ] as const
                ).map((f) => (
                  <div key={f.key}>
                    <label className="mono" style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "6px", display: "block" }}>
                      <span style={{ color: "var(--green)" }}>const </span>
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      style={{
                        width: "100%",
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        borderRadius: "6px",
                        padding: "10px 14px",
                        color: "var(--text)",
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "16px",
                        outline: "none",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--green)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                    />
                  </div>
                ))}
                <div>
                  <label className="mono" style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "6px", display: "block" }}>
                    <span style={{ color: "var(--green)" }}>const </span>
                    {c.form.message}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={c.form.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    style={{
                      width: "100%",
                      background: "var(--bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "10px 14px",
                      color: "var(--text)",
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "16px",
                      outline: "none",
                      resize: "vertical",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--green)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                  />
                </div>
                <button onClick={handleSubmit} className="btn-primary" style={{ width: "100%", textAlign: "center" }}>
                  {c.form.send}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
