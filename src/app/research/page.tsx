import { profile } from "@/content/profile";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Citation } from "@/components/Citation";
import { JsonLd } from "@/components/JsonLd";
import { articleLd, bookLd, breadcrumbLd, graph } from "@/lib/jsonld";
import { bookCitation, paperCitation } from "@/lib/citation";
import { formatDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";
import type { Paper } from "@/content/types";

const summary = `${profile.identity.shortName} researches the continuing professional development of school principals and education administrators in Sri Lanka. Her work includes ${profile.papers.length} papers, published in international journals and by the National Institute of Education, and ${profile.books.length} books in Sinhala.`;

export const metadata = buildMetadata({
  title: "Research",
  description: `${summary} Citations for each publication.`.slice(0, 300),
  path: "/research",
});

const byDate = (a: Paper, b: Paper) => b.date.localeCompare(a.date);

function PaperItem({ p }: { p: Paper }) {
  return (
    <li id={p.id} className="scroll-mt-24 border-t border-line pt-8 first:border-0 first:pt-0">
      <article>
        <p className="text-sm text-muted">
          <time dateTime={p.date}>{formatDate(p.date, true)}</time>
          {p.issn ? ` · ISSN ${p.issn}` : ""}
        </p>
        <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
        <p className="mt-1 text-muted">
          {p.venue}
          {p.volume ? `, Vol. ${p.volume}` : ""}
          {p.issue ? `, Issue ${p.issue}` : ""}
          {p.pages ? `, pp. ${p.pages}` : ""}
          {p.place ? ` · ${p.place}` : ""}
        </p>
        {(p.doi || p.url) && (
          <p className="mt-2 flex flex-wrap gap-x-5">
            {p.doi && (
              <a href={`https://doi.org/${p.doi}`} className="inline-flex min-h-11 items-center link" rel="noopener">
                DOI: {p.doi}
              </a>
            )}
            {p.url && (
              <a href={p.url} className="inline-flex min-h-11 items-center link" rel="noopener">
                Journal website
              </a>
            )}
          </p>
        )}
        <Citation segments={paperCitation(p)} />
      </article>
    </li>
  );
}

export default function ResearchPage() {
  const intl = profile.papers.filter((p) => p.venueType !== "local-journal").sort(byDate);
  const local = profile.papers.filter((p) => p.venueType === "local-journal").sort(byDate);
  return (
    <>
      <JsonLd
        data={graph(
          ...profile.books.map(bookLd),
          ...profile.papers.map(articleLd),
          breadcrumbLd([{ name: "Research", path: "/research" }]),
        )}
      />
      <PageHeader eyebrow="Research" title="Research & publications" summary={summary} />

      <Section id="areas" title="Research areas">
        <ul className="flex flex-wrap gap-2">
          {profile.researchAreas.map((a) => (
            <li key={a} className="rounded-full border border-line-soft bg-surface-high px-4 py-1.5 text-[0.95rem] font-medium">
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="books" title="Books">
        <ul className="space-y-10">
          {profile.books.map((b) => (
            <li key={b.isbn}>
              <article>
                <p className="text-sm text-muted">
                  <time dateTime={String(b.year)}>{b.year}</time> · Sinhala · ISBN {b.isbn}
                </p>
                <h3 className="mt-1 text-xl font-semibold">
                  <span lang="si">{b.titleSi}</span>
                </h3>
                <p className="text-muted">
                  {b.titleRomanized}
                  {b.titleEn ? ` (“${b.titleEn}”)` : ""}
                </p>
                <Citation segments={bookCitation(b)} />
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="papers" title="International journal papers">
        <ol className="space-y-8">
          {intl.map((p) => (
            <PaperItem key={p.id} p={p} />
          ))}
        </ol>
      </Section>

      <Section id="local" title="Local journal">
        <ol className="space-y-8">
          {local.map((p) => (
            <PaperItem key={p.id} p={p} />
          ))}
        </ol>
      </Section>
    </>
  );
}
