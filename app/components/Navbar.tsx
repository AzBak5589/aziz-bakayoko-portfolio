"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const linkStyle = {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: "12px",
    color: "var(--text-muted)",
    textDecoration: "none" as const,
    transition: "color 0.2s",
  };

  return (
    <>
      <nav className={`nav-bar ${scrolled ? "nav-bar--scrolled" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: "var(--green)", fontFamily: "JetBrains Mono, monospace", fontSize: "13px" }}>{">"}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: "14px", color: "var(--text)" }}>
            aziz<span style={{ color: "var(--green)" }}>.dev</span>
          </span>
        </div>

        <div className="nav-links-desktop">
          {t.nav.links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {l.label}
            </a>
          ))}
          <LanguageSwitcher />
          <a href="#contact" className="btn-primary" style={{ padding: "8px 18px", fontSize: "12px", width: "auto" }}>
            {t.nav.hireMe}
          </a>
        </div>

        <div className="nav-bar-actions-mobile">
          <LanguageSwitcher />
          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div className={`nav-mobile-panel ${menuOpen ? "nav-mobile-panel--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="nav-mobile-lang">
          <LanguageSwitcher />
        </div>
        {t.nav.links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className="nav-mobile-link" onClick={closeMenu}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn-primary nav-mobile-cta" onClick={closeMenu}>
          {t.nav.hireMe}
        </a>
      </div>
    </>
  );
}
