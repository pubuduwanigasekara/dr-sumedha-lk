import { profile } from "@/content/profile";
import { isFlag } from "@/content/types";
import { bookCitation, paperCitation, toPlain } from "./citation";
import { formatDate } from "./dates";

const { site, identity } = profile;
const abs = (path: string) => `${site.url}${path}`;

export const PAGES = [
  { path: "/", name: "Home", desc: "Overview, key facts and featured recognition" },
  { path: "/about", name: "About", desc: "Biography, education, career timeline and FAQ" },
  { path: "/research", name: "Research", desc: "Books and journal papers with citations" },
  { path: "/recognition", name: "Recognition", desc: "Awards, memberships and sports leadership" },
  { path: "/global", name: "Global", desc: "International programmes, conferences and British Council roles" },
  { path: "/contact", name: "Contact", desc: "Official contact and speaking or training invitations" },
] as const;

const range = (start?: string, end?: string) =>
  start ? `${formatDate(start)} – ${end === "present" ? "present" : end ? formatDate(end) : ""}` : "";

/** Short, structured profile for answer engines (https://llmstxt.org). */
export function llmsTxt(): string {
  const featured = profile.awards.filter((a) => a.featured);
  return `# ${identity.fullName}

> ${identity.oneLiner}

- Full name: ${identity.fullName}
- Short name: ${identity.shortName}
- Current role: ${identity.jobTitle}, ${identity.worksFor.address} (since ${formatDate("2023-07-11")})
- Service: ${identity.service.name} (${identity.service.abbreviation}), ${identity.service.grade}
- School website: ${identity.worksFor.url}
- Highest qualification: PhD, University of Kelaniya, Sri Lanka
- Research focus: ${profile.researchAreas.slice(0, 3).join("; ")}
- Publications: ${profile.papers.length} research papers, ${profile.books.length} books in Sinhala
- Awards: ${profile.awards.length}, including ${featured.map((a) => `${a.title} ${a.year} (${a.issuer})`).join("; ")}
- Teacher and leader development: Provincial Teacher Trainer (Western Province, since 2004); Trainer for Principals, National Institute of Education; International Validated Trainer, British Council

## Pages

${PAGES.map((p) => `- [${p.name}](${abs(p.path === "/" ? "" : p.path) || site.url}): ${p.desc}`).join("\n")}

## Optional

- [Full profile in Markdown](${abs("/llms-full.txt")}): complete biography, career, publications and awards
`;
}

/** Complete profile in clean Markdown, generated from profile.ts at build time. */
export function llmsFullTxt(): string {
  const p = profile;
  const lines: string[] = [];
  const h = (t: string) => lines.push("", `## ${t}`, "");

  lines.push(`# ${identity.fullName}`, "", `> ${identity.oneLiner}`, "");
  lines.push(`Short name: ${identity.shortName}. Website: ${site.url}`);

  h("Summary");
  lines.push(p.bio.summary);

  h("Biography");
  lines.push(p.bio.long.join("\n\n"));

  h("Current positions");
  p.currentRoles.forEach((r) =>
    lines.push(`- ${r.title}, ${r.organisation}${r.location ? `, ${r.location}` : ""}${r.start ? ` (${range(r.start, r.end)})` : ""}`),
  );

  h("Career");
  p.career.forEach((r) =>
    lines.push(
      `- ${r.start ? range(r.start, r.end) : r.durationNote}: ${r.title}, ${r.organisation}${r.location ? `, ${r.location}` : ""}${r.detail ? `. ${r.detail}` : ""}`,
    ),
  );

  h("Education");
  p.education.forEach((q) => {
    const inst = isFlag(q.institution) ? "" : `, ${q.institution}`;
    const extras = [q.medium && `${q.medium} medium`, q.honours].filter(Boolean).join(", ");
    lines.push(`- ${q.award}${inst}${extras ? ` (${extras})` : ""}`);
  });

  h("Professional development programmes");
  p.professionalDevelopment.forEach((x) =>
    lines.push(`- ${x.title}: ${x.host}, ${x.place}${x.sponsor ? ` (funded by ${x.sponsor})` : ""}`),
  );

  h("Research areas");
  p.researchAreas.forEach((a) => lines.push(`- ${a}`));

  h("Books");
  p.books.forEach((b) => lines.push(`- ${toPlain(bookCitation(b))}`));

  h("Papers");
  p.papers.forEach((x) => lines.push(`- ${toPlain(paperCitation(x))}`));

  h("Awards and recognition");
  p.awards.forEach((a) => lines.push(`- ${a.year}: ${a.title}, ${a.issuer}`));

  h("British Council roles");
  p.britishCouncil.forEach((m) => lines.push(`- ${m.role}, ${m.organisation}${m.since ? ` (since ${m.since})` : ""}`));

  h("International programmes and conferences");
  p.programmes.forEach((x) =>
    lines.push(
      `- ${x.title}: ${x.host}, ${x.place}, ${x.country}${x.date ? ` (${range(x.date, x.dateEnd)})` : ""}${x.sponsor ? `; sponsored by ${x.sponsor}` : ""}${x.detail ? `. ${x.detail}` : ""}`,
    ),
  );

  h("Professional memberships");
  p.memberships.forEach((m) => lines.push(`- ${m.role}, ${m.organisation}${m.since ? ` (since ${m.since})` : ""}`));

  h("Sports leadership");
  p.sportsLeadership.forEach((m) => lines.push(`- ${m.role}, ${m.organisation}`));

  h("Frequently asked questions");
  p.faqs.forEach((f) => lines.push(`### ${f.q}`, "", f.a, ""));

  h("Contact");
  lines.push(`${p.contact.official.label}, ${p.contact.official.address.join(", ")}. ${p.contact.official.url}`);
  lines.push(`Speaking and training invitations: ${abs("/contact")}`);

  return lines.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}
