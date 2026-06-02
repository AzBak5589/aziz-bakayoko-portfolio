import type { Dictionary, Locale } from "./types";
import en from "./dictionaries/en";
import fr from "./dictionaries/fr";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const locales: Locale[] = ["fr", "en"];
export const defaultLocale: Locale = "fr";
