"use client";

import { useLanguage } from "../providers/LanguageProvider";
import type { Locale } from "../i18n/types";

const options: { code: Locale; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="lang-switcher"
      role="group"
      aria-label="Choisir la langue / Choose language"
    >
      {options.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          className={`lang-switcher__btn ${locale === code ? "lang-switcher__btn--active" : ""}`}
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
