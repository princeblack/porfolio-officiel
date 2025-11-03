export type PersonaKey = "developer" | "cyber";

export interface RibbonItem {
  label: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  cta?: {
    label: string;
    href: string;
  };
}

export interface ProjectHighlight {
  title: string;
  description: string;
  stat: string;
  media: {
    type: "image" | "video";
    src: string;
    alt: string;
  };
  href: string;
  hrefLabel: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface PersonaCta {
  label: string;
  href: string;
  download?: boolean;
}

export interface PersonaContent {
  heroTitle: string;
  heroPitch: string;
  quickSummary: string;
  primaryCta: PersonaCta;
  secondaryCta: PersonaCta;
  ribbon: RibbonItem[];
  services: ServiceItem[];
  projects: ProjectHighlight[];
  stats: {
    label: string;
    value: string;
  }[];
  testimonials: Testimonial[];
  availability: string;
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPageContent {
  title: string;
  intro: string;
  lastUpdated?: string;
  sections: LegalSection[];
}

export interface Dictionary {
  locale: string;
  nav: {
    brand: string;
    links: {
      href: string;
      label: string;
    }[];
    contact: string;
  };
  hero: {
    greeting: string;
    tagline: string;
    notice: string;
    personaToggle: {
      label: string;
      developer: string;
      cyber: string;
    };
    skillsDrawer: {
      title: string;
      closeLabel: string;
    };
  };
  personas: Record<PersonaKey, PersonaContent>;
  insightSection: {
    title: string;
    subtitle: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  footer: {
    rights: string;
    socialLabel: string;
    legal: {
      impressum: string;
      privacy: string;
    };
  };
  legalPages: {
    impressum: LegalPageContent;
    privacy: LegalPageContent;
  };
  contact: {
    emailLabel: string;
    locationLabel: string;
    availabilityLabel: string;
    availability: string;
  };
}
