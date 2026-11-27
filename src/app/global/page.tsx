import { profile } from "@/content/profile";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, graph } from "@/lib/jsonld";
import { formatDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";

const summary = `${profile.identity.shortName} has served as a British Council international coordinator, leading school partnerships with the United Kingdom. She has taken part in professional programmes and conferences in the USA, India, Japan, Indonesia, Thailand and Malaysia.`;

export const metadata = buildMetadata({ title: "Global education", description: summary, path: "/global" });

export default function GlobalPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: "Global education", path: "/global" }]))} />
      <PageHeader eyebrow="Global" title="Global education" summary={summary} />

      <Section id="british-council" title="British Council roles">
        <ul className="divide-y divide-line border-y border-line">
          {profile.britishCouncil.map((m) => (
            <li key={m.role} className="py-4">
              <p className="font-medium">{m.role}</p>
              <p className="text-muted">
                {m.organisation}
                {m.since ? ` · since ${m.since}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="programmes" title="International programmes & conferences">
        <ul className="space-y-6">
          {profile.programmes.map((x) => (
            <li key={x.title + x.host} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <p className="text-xs font-medium tracking-[0.04em] text-muted uppercase sm:pt-1.5">{x.country}</p>
              <div>
                <h3 className="font-sans text-lg font-semibold">{x.title}</h3>
                <p className="text-muted">
                  {x.host}, {x.place}
                  {x.date && (
                    <>
                      {" · "}
                      <time dateTime={x.date}>{formatDate(x.date)}</time>
                      {x.dateEnd && (
                        <>
                          {" – "}
                          <time dateTime={x.dateEnd}>{formatDate(x.dateEnd)}</time>
                        </>
                      )}
                    </>
                  )}
                </p>
                {(x.sponsor || x.detail) && (
                  <p className="mt-1 text-[0.95rem] text-muted">
                    {x.sponsor ? `Sponsored by ${x.sponsor}.` : ""} {x.detail}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
