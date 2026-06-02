"use client";

import { useLanguage } from "../providers/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "clamp(1.5rem, 4vw, 2rem) clamp(1rem, 4vw, 5%)" }}>
      <div className="footer-inner">
        <span className="mono" style={{ color: "var(--text-muted)", fontSize: "12px" }}>
          <span style={{ color: "var(--green)" }}>{">"}</span> aziz.bakayoko — Abidjan, CI
        </span>
        <span className="mono" style={{ color: "var(--text-muted)", fontSize: "clamp(10px, 2.5vw, 12px)" }}>
          {t.footer.builtWith}
        </span>
      </div>
    </footer>
  );
}
