/**
 * Content model for the site. `profile.ts` is the single source of truth:
 * pages, JSON-LD, llms.txt / llms-full.txt and the sitemap all read from it.
 */

/**
 * Marks data that must not be published until someone resolves it.
 * Flagged values are never rendered on the public site; run
 * `npm run check:content` to list every open item.
 */
export type Flag = { status: "TO_FILL" | "CONFIRM"; note: string };

export const isFlag = (v: unknown): v is Flag =>
  typeof v === "object" && v !== null && "status" in v && "note" in v;

/** "2023-07-11", "2021-05" or "2016" */
export type ISODate = string;

export interface Link {
  label: string;
  url: string;
}

export interface Identity {
  fullName: string;
  shortName: string;
  alternateNames: string[];
  honorificPrefix: string;
  givenName: string;
  familyName: string;
  /** APA-style author name used in citations */
  citationName: string;
  jobTitle: string;
  service: { name: string; abbreviation: string; grade: string };
  worksFor: { name: string; url: string; address: string; locality: string };
  oneLiner: string;
  taglines: { default: string; alternates: string[] };
  photo: { alt: string };
  /** LinkedIn, Google Scholar, ResearchGate, ORCID… */
  sameAs: { label: string; url: string | Flag }[];
}

export interface Contact {
  email: string | Flag;
  phone: string | Flag;
  /** Nothing personal is published until the matching flag is true. */
  publish: { email: boolean; phone: boolean };
  official: { label: string; address: string[]; url: string };
}

export interface Pillar {
  id: string;
  title: string;
  summary: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  /** How the number was counted, kept for review */
  basis: string;
}

export interface Qualification {
  award: string;
  institution: string | Flag;
  medium?: "English" | "Sinhala";
  honours?: string;
  detail?: string;
  year?: ISODate | Flag;
  thesisTitle?: string | Flag;
  level: "doctorate" | "masters" | "postgraduate-diploma" | "diploma" | "bachelors" | "certificate";
}

export interface Role {
  title: string;
  organisation: string;
  location?: string;
  start?: ISODate;
  end?: ISODate | "present";
  /** Used when exact dates are unknown */
  durationNote?: string;
  detail?: string;
}

export interface Award {
  title: string;
  year: string;
  issuer: string;
  scope: "national" | "international";
  featured?: boolean;
  note?: string;
}

export interface Book {
  titleSi: string;
  titleRomanized: string;
  titleEn?: string;
  year: number;
  isbn: string;
  inLanguage: "si";
  flags?: Flag[];
}

export interface Paper {
  id: string;
  title: string;
  venue: string;
  venueType: "international-journal" | "local-journal" | "monograph";
  publisher?: string;
  place?: string;
  issn?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  /** "2021-05" */
  date: ISODate;
  doi?: string;
  url?: string;
  flags?: Flag[];
}

export interface Programme {
  title: string;
  host: string;
  place: string;
  country: string;
  date?: ISODate;
  dateEnd?: ISODate;
  sponsor?: string;
  detail?: string;
}

export interface Membership {
  role: string;
  organisation: string;
  since?: string;
  until?: string;
}

export interface Faq {
  q: string;
  /** 40–60 words, self-contained, restates the subject first */
  a: string;
}

export interface Profile {
  site: {
    /** Production origin without trailing slash */
    url: string;
    domainFlag?: Flag;
    locale: string;
    accent: "burgundy" | "teal";
  };
  identity: Identity;
  contact: Contact;
  bio: {
    /** Answer-first summary used on Home and in meta descriptions */
    summary: string;
    short: string;
    long: string[];
    welcomeNote: { paragraphs: string[]; draft: boolean };
  };
  pillars: Pillar[];
  stats: Stat[];
  education: Qualification[];
  professionalDevelopment: Programme[];
  currentRoles: Role[];
  career: Role[];
  awards: Award[];
  books: Book[];
  papers: Paper[];
  researchAreas: string[];
  britishCouncil: Membership[];
  programmes: Programme[];
  memberships: Membership[];
  sportsLeadership: Membership[];
  faqs: Faq[];
  /** Open questions that are not attached to a specific field */
  openItems: Flag[];
}
