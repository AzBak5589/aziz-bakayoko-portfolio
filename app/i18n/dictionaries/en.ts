import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title: "Aziz Bakayoko — Fintech Developer · Abidjan",
    description:
      "Full-stack Fintech Engineer specialized in West African capital markets, BCEAO-compliant banking systems, BRVM data platforms, and mobile money integrations.",
  },
  nav: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { id: "about", label: "about" },
      { id: "skills", label: "skills" },
      { id: "experience", label: "experience" },
      { id: "projects", label: "projects" },
      { id: "services", label: "services" },
      { id: "contact", label: "contact" },
    ],
    hireMe: "hire_me()",
  },
  hero: {
    available: "// available for hire",
    subtitle: "Application Analyst · Fintech Engineer",
    location: "📍 Abidjan, Côte d'Ivoire",
    hireMe: "hire_me()",
    viewWork: "view_work()",
    codeLines: [
      "const developer = {",
      '  name: "Aziz Bakayoko",',
      '  role: "Application Analyst @ BGFI Bank",',
      '  location: "Abidjan, Côte d\'Ivoire",',
      '  expertise: ["Fintech", "Banking Systems", "Capital Markets"],',
      '  stack: ["Java", "Spring Boot", "React", "Next.js", "TypeScript"],',
      "  available: true,  // open to freelance & consulting",
      "};",
    ],
  },
  sections: {
    skills: "tech_stack",
    experience: "experience",
    projects: "projects",
    services: "services",
    contact: "contact",
    sectionComment: "// section",
  },
  skills: {
    categories: {
      backend: "backend",
      frontend: "frontend",
      databases: "databases",
      devops: "devops",
      tools: "tools",
      finance: "finance & compliance",
    },
  },
  profile: {
    bio: "Full-stack engineer with deep expertise in fintech infrastructure for West African markets. I build secure, regulatory-compliant banking systems, BRVM market data platforms, mobile money integrations, and investment tools. Currently operating at the intersection of traditional finance and modern software engineering.",
  },
  experiences: [
    {
      company: "BGFI Bank Côte d'Ivoire",
      role: "Application Analyst",
      period: "June 2026 – Present",
      location: "Abidjan, CI",
      type: "current",
      highlights: [
        "Banking-grade application development under BCEAO/COBAC regulatory framework",
        "Implementing secure backend systems with Java Spring Boot",
        "Following strict security, logging and compliance standards",
      ],
    },
    {
      company: "MADIS INVEST / MADIS FINANCE",
      role: "Senior Application Developer",
      period: "2023 – 2025",
      location: "Abidjan, CI",
      type: "past",
      highlights: [
        "Built madisinvest.com — a full investment platform serving West African markets",
        "Developed UMOA Trading Desk: 863 OAT/BAT bond titles with correct day-count conventions",
        "Built Node.js/Express HTTP proxy deployed on Render for MTN Mobile Money IP whitelisting",
        "Integrated MTN, Orange, Wave, Moov mobile money payment APIs",
        "Produced 170-page BCEAO PSP accreditation payment operations manual",
        "KYC/AML frameworks aligned to Instructions 008-05-2015 and 001-01-2024",
        "BRVM market data integrations with weekly analysis content pipeline",
      ],
    },
    {
      company: "OSIS Technologies",
      role: "Software Engineer",
      period: "2021 – 2023",
      location: "Abidjan, CI",
      type: "past",
      highlights: [
        "Built critical accounting system for the Ivorian Public Treasury",
        "Full-stack development on government-grade financial infrastructure",
      ],
    },
  ],
  projects: [
    {
      name: "UMOA Trading Desk v4",
      description:
        "Single-file financial terminal covering 863 bond titles (OAT/BAT) for the UEMOA secondary market. Implements precise day-count conventions — Actual/Actual ISMA for OAT, Actual/360 for BAT — validated against the official UMOA simulator.",
      stack: ["HTML/JS", "Financial Math", "UEMOA API"],
      type: "fintech",
    },
    {
      name: "madisinvest.com",
      description:
        "Full investment platform for West African retail investors built with Next.js. Features BRVM live data, portfolio management, mobile money payments, and secure authentication.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
      type: "platform",
    },
    {
      name: "Adaptive Intelligent Tutor",
      description:
        "AI-powered adaptive learning MVP with personalized learning paths. FastAPI backend with scikit-learn models, Redis caching, and React/Vite frontend.",
      stack: ["FastAPI", "PostgreSQL", "Redis", "scikit-learn", "React"],
      type: "ai",
    },
    {
      name: "BCEAO PSP Accreditation Docs",
      description:
        "Complete regulatory compliance documentation for payment service provider accreditation: KYC/AML specs, 170-page operations manual, risk mapping, aligned to BCEAO Instructions.",
      stack: ["Compliance", "KYC/AML", "BCEAO"],
      type: "compliance",
    },
    {
      name: "MTN Mobile Money Proxy",
      description:
        "Node.js/Express HTTP proxy deployed on Render to resolve IP whitelisting constraints for MTN Mobile Money API integration in a Next.js production environment.",
      stack: ["Node.js", "Express", "Render", "MTN API"],
      type: "infra",
    },
    {
      name: "Ivorian Public Treasury Accounting System",
      description:
        "Mission-critical accounting platform for the Ivorian Public Treasury. Full-stack government-grade financial infrastructure with audit trails and compliance controls.",
      stack: ["Java", "Spring Boot", "PostgreSQL"],
      type: "enterprise",
    },
  ],
  projectFilters: {
    all: "all",
    fintech: "fintech",
    platform: "platform",
    ai: "ai",
    infra: "infra",
    compliance: "compliance",
    enterprise: "enterprise",
  },
  servicesIntro:
    "Available for freelance projects, consulting, and technical advisory. Specialized in West African financial markets and regulatory-compliant fintech engineering.",
  services: [
    {
      icon: "💳",
      title: "Fintech & Banking Systems",
      description:
        "Secure, BCEAO/COBAC-compliant banking applications, payment gateways, and core banking integrations.",
    },
    {
      icon: "📊",
      title: "Capital Markets Platforms",
      description: "BRVM/UEMOA trading terminals, bond pricing engines, portfolio management systems.",
    },
    {
      icon: "📱",
      title: "Mobile Money Integration",
      description: "MTN, Orange, Wave, Moov API integrations for West African payment flows.",
    },
    {
      icon: "🔒",
      title: "Compliance & Regulatory Tech",
      description: "KYC/AML frameworks, regulatory documentation, PSP accreditation support.",
    },
    {
      icon: "⚙️",
      title: "Full-Stack Web Applications",
      description: "End-to-end product development with Java Spring Boot backends and React/Next.js frontends.",
    },
    {
      icon: "🤖",
      title: "AI-Powered Applications",
      description: "Machine learning integrations, adaptive systems, intelligent data pipelines.",
    },
  ],
  contact: {
    heading: "Let's build something",
    headingHighlight: "remarkable",
    intro:
      "Open to freelance projects, consulting, and technical advisory — especially in fintech, West African capital markets, and BCEAO/COBAC-regulated systems.",
    labels: {
      email: "email",
      location: "location",
      availability: "availability",
      phone: "phone",
    },
    availability: "Open to freelance & consulting",
    location: "Abidjan, Côte d'Ivoire",
    emailSubject: "Portfolio Inquiry",
    form: {
      name: "name",
      email: "email",
      subject: "subject",
      message: "message",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      subjectPlaceholder: "Project inquiry",
      messagePlaceholder: "Describe your project...",
      send: "send_message()",
      sentTitle: "Email client opened!",
      sentHint: "Complete the send in your mail app.",
      sendAnother: "send_another()",
    },
  },
  footer: {
    builtWith: 'built_with({ next: "16", tailwind: "4", passion: "∞" })',
  },
  tags: {
    current: "current",
  },
};

export default en;
