export type Locale = "fr" | "en";

export type SkillCategoryKey = "backend" | "frontend" | "databases" | "devops" | "tools" | "finance";

export type ProjectType =
  | "fintech"
  | "platform"
  | "ai"
  | "compliance"
  | "infra"
  | "enterprise";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    openMenu: string;
    closeMenu: string;
    links: { id: string; label: string }[];
    hireMe: string;
  };
  hero: {
    available: string;
    subtitle: string;
    location: string;
    hireMe: string;
    viewWork: string;
    codeLines: string[];
  };
  sections: {
    skills: string;
    experience: string;
    projects: string;
    services: string;
    contact: string;
    sectionComment: string;
  };
  skills: {
    categories: Record<SkillCategoryKey, string>;
  };
  experiences: {
    company: string;
    role: string;
    period: string;
    location: string;
    type: "current" | "past";
    highlights: string[];
  }[];
  projects: {
    name: string;
    description: string;
    stack: string[];
    type: ProjectType;
  }[];
  projectFilters: Record<"all" | ProjectType, string>;
  services: {
    icon: string;
    title: string;
    description: string;
  }[];
  servicesIntro: string;
  profile: {
    bio: string;
  };
  contact: {
    heading: string;
    headingHighlight: string;
    intro: string;
    labels: {
      email: string;
      location: string;
      availability: string;
      phone: string;
    };
    availability: string;
    location: string;
    emailSubject: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      send: string;
      sentTitle: string;
      sentHint: string;
      sendAnother: string;
    };
  };
  footer: {
    builtWith: string;
  };
  tags: {
    current: string;
  };
};
