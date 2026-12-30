export type Locale = "en" | "pt";

export type TextBlock = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ProjectLink = { label: string; href: string };

export type DiagramKind = "modernization" | "inventory";

export type Project = {
  id: string;
  title: string;
  org: string;
  period?: string;
  /** Marks the period with the accent colour. */
  current?: boolean;
  /** Featured projects get more space and a diagram. */
  featured?: boolean;
  summary: string;
  blocks?: TextBlock[];
  stack: string[];
  links?: ProjectLink[];
  diagram?: {
    kind: DiagramKind;
    title: string;
    caption: string;
    /** Translatable labels used inside the SVG. */
    labels: Record<string, string>;
  };
};

export type Job = {
  role: string;
  org: string;
  period: string;
  place?: string;
  current?: boolean;
  points: string[];
};

export type Row = { label: string; text: string };

export type Content = {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  meta: { title: string; description: string };
  ui: {
    skipLink: string;
    languageNav: string;
    themePrefix: string;
    themeDark: string;
    themeLight: string;
    themeSuffix: string;
    resume: string;
    photoAlt: string;
    stack: string;
    sections: {
      projects: string;
      experience: string;
      skills: string;
      education: string;
      contact: string;
    };
    labels: {
      now: string;
      since: string;
      links: string;
      education: string;
      languages: string;
    };
    footer: string;
  };
  intro: {
    role: string;
    location: string;
    lede: string;
    secondary: string;
    now: string;
    since: string;
  };
  projects: Project[];
  experience: Job[];
  skills: Row[];
  education: Row[];
  languages: Row[];
  contact: {
    location: Row;
  };
};
