import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./providers/LanguageProvider";
import fr from "./i18n/dictionaries/fr";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: fr.meta.title,
  description: fr.meta.description,
  keywords: ["Aziz Bakayoko", "Fintech Developer", "BRVM", "UEMOA", "Java Spring Boot", "React", "Abidjan", "Côte d'Ivoire"],
  authors: [{ name: "Aziz Bakayoko" }],
  openGraph: {
    title: fr.meta.title,
    description: fr.meta.description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
