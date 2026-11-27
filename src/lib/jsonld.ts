import { profile } from "@/content/profile";
import { isFlag, type Book, type Paper } from "@/content/types";
import { paperCitation, toPlain } from "./citation";

const { site, identity } = profile;
const url = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  school: `${site.url}/#school`,
};

/** Photo URL used in JSON-LD. Points at the OG image, a stable absolute URL. */
const imageUrl = `${site.url}/opengraph-image`;

const org = (name: string, type = "Organization") => ({ "@type": type, name });

const ALUMNI = [
  "University of Kelaniya",
  "University of Colombo",
  "The Open University of Sri Lanka",
  "National Institute of Education, Sri Lanka",
];

export function personLd() {
  const sameAs = identity.sameAs.map((s) => s.url).filter((u): u is string => !isFlag(u));
  return {
    "@type": "Person",
    "@id": ids.person,
    name: identity.fullName,
    alternateName: [identity.shortName, ...identity.alternateNames],
    honorificPrefix: identity.honorificPrefix,
    givenName: identity.givenName,
    familyName: identity.familyName,
    gender: "Female",
    nationality: { "@type": "Country", name: "Sri Lanka" },
    jobTitle: identity.jobTitle,
    description: profile.bio.short,
    url: site.url,
    image: imageUrl,
    worksFor: {
      "@type": "EducationalOrganization",
      "@id": ids.school,
      name: identity.worksFor.name,
      url: identity.worksFor.url,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Stanmore Crescent",
        addressLocality: "Colombo 07",
        addressCountry: "LK",
      },
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "School Principal",
      occupationLocation: { "@type": "Country", name: "Sri Lanka" },
    },
    alumniOf: ALUMNI.map((n) => org(n, "CollegeOrUniversity")),
    hasCredential: profile.education.map((q) => ({
      "@type": "EducationalOccupationalCredential",
      name: q.award,
      credentialCategory: q.level === "certificate" ? "certificate" : q.level.includes("diploma") ? "diploma" : "degree",
      ...(isFlag(q.institution) ? {} : { recognizedBy: org(q.institution) }),
    })),
    award: profile.awards.map((a) => `${a.title} ${a.year} (${a.issuer})`),
    memberOf: [
      ...profile.memberships.map((m) => org(m.organisation)),
      ...profile.sportsLeadership.map((m) => ({
        "@type": "OrganizationRole",
        roleName: m.role,
        memberOf: org(m.organisation, "SportsOrganization"),
      })),
    ],
    knowsAbout: profile.researchAreas,
    knowsLanguage: ["en", "si"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: identity.shortName,
    description: identity.oneLiner,
    inLanguage: "en",
    publisher: { "@id": ids.person },
    about: { "@id": ids.person },
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: url(it.path),
    })),
  };
}

export function profilePageLd(path: string) {
  return {
    "@type": "ProfilePage",
    "@id": `${url(path)}#profilepage`,
    url: url(path),
    name: `About ${identity.shortName}`,
    isPartOf: { "@id": ids.website },
    mainEntity: { "@id": ids.person },
  };
}

export function faqLd() {
  return {
    "@type": "FAQPage",
    mainEntity: profile.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleLd(p: Paper) {
  return {
    "@type": "ScholarlyArticle",
    "@id": `${url("/research")}#${p.id}`,
    headline: p.title.length > 110 ? `${p.title.slice(0, 107)}…` : p.title,
    name: p.title,
    author: { "@id": ids.person },
    datePublished: p.date,
    inLanguage: "en",
    ...(p.doi
      ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi }, sameAs: `https://doi.org/${p.doi}` }
      : {}),
    ...(p.pages ? { pagination: p.pages } : {}),
    isPartOf:
      p.venueType === "monograph"
        ? { "@type": "Book", name: p.venue, ...(p.publisher ? { publisher: org(p.publisher) } : {}) }
        : {
            "@type": "PublicationIssue",
            ...(p.issue ? { issueNumber: p.issue } : {}),
            isPartOf: {
              "@type": "PublicationVolume",
              ...(p.volume ? { volumeNumber: p.volume } : {}),
              isPartOf: {
                "@type": "Periodical",
                name: p.venue,
                ...(p.issn ? { issn: p.issn } : {}),
                ...(p.publisher ? { publisher: org(p.publisher) } : {}),
              },
            },
          },
    description: toPlain(paperCitation(p)),
  };
}

export function bookLd(b: Book) {
  return {
    "@type": "Book",
    "@id": `${url("/research")}#isbn-${b.isbn}`,
    name: b.titleSi,
    alternateName: [b.titleRomanized, ...(b.titleEn ? [b.titleEn] : [])],
    author: { "@id": ids.person },
    isbn: b.isbn,
    inLanguage: b.inLanguage,
    datePublished: String(b.year),
  };
}

/** Wrap one or more nodes into a single @graph document. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
