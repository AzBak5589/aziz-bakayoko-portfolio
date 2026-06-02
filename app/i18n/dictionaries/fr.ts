import type { Dictionary } from "../types";

const fr: Dictionary = {
  meta: {
    title: "Aziz Bakayoko — Développeur Fintech · Abidjan",
    description:
      "Ingénieur full-stack Fintech spécialisé dans les marchés financiers ouest-africains, systèmes bancaires conformes BCEAO, plateformes BRVM et intégrations mobile money.",
  },
  nav: {
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    links: [
      { id: "about", label: "à propos" },
      { id: "skills", label: "compétences" },
      { id: "experience", label: "expérience" },
      { id: "projects", label: "projets" },
      { id: "services", label: "services" },
      { id: "contact", label: "contact" },
    ],
    hireMe: "me_contacter()",
  },
  hero: {
    available: "// disponible pour missions",
    subtitle: "Analyste Développeur · Ingénieur Fintech",
    location: "📍 Abidjan, Côte d'Ivoire",
    hireMe: "me_contacter()",
    viewWork: "voir_projets()",
    codeLines: [
      "const developpeur = {",
      '  nom: "Aziz Bakayoko",',
      '  role: "Analyste Développeur @ BGFI Bank",',
      '  localisation: "Abidjan, Côte d\'Ivoire",',
      '  expertise: ["Fintech", "Systèmes bancaires", "Marchés financiers"],',
      '  stack: ["Java", "Spring Boot", "React", "Next.js", "TypeScript"],',
      "  disponible: true,  // freelance & conseil",
      "};",
    ],
  },
  sections: {
    skills: "stack_tech",
    experience: "experience",
    projects: "projets",
    services: "services",
    contact: "contact",
    sectionComment: "// section",
  },
  skills: {
    categories: {
      backend: "backend",
      frontend: "frontend",
      databases: "bases de données",
      devops: "devops",
      tools: "outils",
      finance: "finance & conformité",
    },
  },
  profile: {
    bio: "Ingénieur full-stack expert en infrastructure fintech pour les marchés ouest-africains. Je conçois des systèmes bancaires sécurisés et conformes, des plateformes de données BRVM, des intégrations mobile money et des outils d'investissement. J'opère à l'intersection de la finance traditionnelle et de l'ingénierie logicielle moderne.",
  },
  experiences: [
    {
      company: "BGFI Bank Côte d'Ivoire",
      role: "Analyste Développeur",
      period: "Juin 2026 – Présent",
      location: "Abidjan, CI",
      type: "current",
      highlights: [
        "Développement d'applications bancaires sous cadre réglementaire BCEAO/COBAC",
        "Mise en place de backends sécurisés avec Java Spring Boot",
        "Respect des standards stricts de sécurité, journalisation et conformité",
      ],
    },
    {
      company: "MADIS INVEST / MADIS FINANCE",
      role: "Développeur d'applications senior",
      period: "2023 – 2025",
      location: "Abidjan, CI",
      type: "past",
      highlights: [
        "Création de madisinvest.com — plateforme d'investissement pour l'Afrique de l'Ouest",
        "UMOA Trading Desk : 863 titres OAT/BAT avec conventions de décompte correctes",
        "Proxy HTTP Node.js/Express sur Render pour whitelisting IP MTN Mobile Money",
        "Intégration des APIs mobile money MTN, Orange, Wave, Moov",
        "Manuel opérationnel de 170 pages pour accréditation PSP BCEAO",
        "Cadres KYC/AML alignés sur les Instructions 008-05-2015 et 001-01-2024",
        "Intégrations données BRVM avec pipeline de contenu d'analyse hebdomadaire",
      ],
    },
    {
      company: "OSIS Technologies",
      role: "Ingénieur logiciel",
      period: "2021 – 2023",
      location: "Abidjan, CI",
      type: "past",
      highlights: [
        "Système comptable critique pour le Trésor public ivoirien",
        "Développement full-stack sur infrastructure financière de niveau gouvernemental",
      ],
    },
  ],
  projects: [
    {
      name: "UMOA Trading Desk v4",
      description:
        "Terminal financier couvrant 863 titres obligataires (OAT/BAT) pour le marché secondaire UEMOA. Conventions de décompte précises — Actual/Actual ISMA pour OAT, Actual/360 pour BAT — validées contre le simulateur UMOA officiel.",
      stack: ["HTML/JS", "Math financière", "API UEMOA"],
      type: "fintech",
    },
    {
      name: "madisinvest.com",
      description:
        "Plateforme d'investissement pour particuliers ouest-africains avec Next.js. Données BRVM en direct, gestion de portefeuille, paiements mobile money et authentification sécurisée.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
      type: "platform",
    },
    {
      name: "Tuteur Intelligent Adaptatif",
      description:
        "MVP d'apprentissage adaptatif par IA avec parcours personnalisés. Backend FastAPI, modèles scikit-learn, cache Redis et frontend React/Vite.",
      stack: ["FastAPI", "PostgreSQL", "Redis", "scikit-learn", "React"],
      type: "ai",
    },
    {
      name: "Docs accréditation PSP BCEAO",
      description:
        "Documentation complète de conformité pour accréditation prestataire de services de paiement : specs KYC/AML, manuel de 170 pages, cartographie des risques, aligné BCEAO.",
      stack: ["Conformité", "KYC/AML", "BCEAO"],
      type: "compliance",
    },
    {
      name: "Proxy MTN Mobile Money",
      description:
        "Proxy HTTP Node.js/Express sur Render pour contourner les contraintes de whitelisting IP de l'API MTN Mobile Money en production Next.js.",
      stack: ["Node.js", "Express", "Render", "API MTN"],
      type: "infra",
    },
    {
      name: "Système comptable Trésor public ivoirien",
      description:
        "Plateforme comptable critique pour le Trésor public. Infrastructure financière gouvernementale avec pistes d'audit et contrôles de conformité.",
      stack: ["Java", "Spring Boot", "PostgreSQL"],
      type: "enterprise",
    },
  ],
  projectFilters: {
    all: "tous",
    fintech: "fintech",
    platform: "plateforme",
    ai: "ia",
    infra: "infra",
    compliance: "conformité",
    enterprise: "entreprise",
  },
  servicesIntro:
    "Disponible pour missions freelance, conseil et accompagnement technique. Spécialisé dans les marchés financiers ouest-africains et l'ingénierie fintech conforme aux réglementations.",
  services: [
    {
      icon: "💳",
      title: "Fintech & systèmes bancaires",
      description:
        "Applications bancaires conformes BCEAO/COBAC, passerelles de paiement et intégrations core banking.",
    },
    {
      icon: "📊",
      title: "Plateformes marchés financiers",
      description: "Terminaux BRVM/UEMOA, moteurs de pricing obligataire, gestion de portefeuille.",
    },
    {
      icon: "📱",
      title: "Intégration mobile money",
      description: "Intégrations API MTN, Orange, Wave, Moov pour les flux de paiement en Afrique de l'Ouest.",
    },
    {
      icon: "🔒",
      title: "Conformité & réglementation",
      description: "Cadres KYC/AML, documentation réglementaire, accompagnement accréditation PSP.",
    },
    {
      icon: "⚙️",
      title: "Applications web full-stack",
      description: "Développement produit de bout en bout : backends Java Spring Boot et frontends React/Next.js.",
    },
    {
      icon: "🤖",
      title: "Applications IA",
      description: "Intégrations machine learning, systèmes adaptatifs, pipelines de données intelligents.",
    },
  ],
  contact: {
    heading: "Construisons quelque chose",
    headingHighlight: "d'exceptionnel",
    intro:
      "Ouvert aux missions freelance, au conseil et à l'accompagnement technique — notamment en fintech, marchés ouest-africains et systèmes réglementés BCEAO/COBAC.",
    labels: {
      email: "email",
      location: "localisation",
      availability: "disponibilité",
      phone: "téléphone",
    },
    availability: "Ouvert au freelance & conseil",
    location: "Abidjan, Côte d'Ivoire",
    emailSubject: "Demande via portfolio",
    form: {
      name: "nom",
      email: "email",
      subject: "sujet",
      message: "message",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "vous@email.com",
      subjectPlaceholder: "Demande de projet",
      messagePlaceholder: "Décrivez votre projet...",
      send: "envoyer_message()",
      sentTitle: "Client mail ouvert !",
      sentHint: "Finalisez l'envoi dans votre application mail.",
      sendAnother: "envoyer_un_autre()",
    },
  },
  footer: {
    builtWith: 'construit_avec({ next: "16", tailwind: "4", passion: "∞" })',
  },
  tags: {
    current: "en cours",
  },
};

export default fr;
