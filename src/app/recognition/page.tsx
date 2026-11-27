import { profile } from "@/content/profile";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { AwardList } from "@/components/AwardList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, graph } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import type { Membership } from "@/content/types";

const summary = `${profile.identity.shortName} has received ${profile.awards.length} national and international awards, including the Ministry of Education's Best Principal Award 2019 and the World Education Congress Asian Education Leadership Award 2019. She also holds leadership roles in national schools' sports bodies.`;

export const metadata = buildMetadata({ title: "Recognition", description: summary, path: "/recognition" });

const sortYear = (y: string) => Number(y.slice(0, 4));

function RoleList({ items }: { items: Membership[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((m) => (
        <li key={m.role + m.organisation} className="py-4">
          <p className="font-medium">{m.organisation}</p>
          <p className="text-muted">
            {m.role}
            {m.since ? ` · since ${m.since}` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function RecognitionPage() {
  const awards = [...profile.awards].sort((a, b) => sortYear(b.year) - sortYear(a.year));
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: "Recognition", path: "/recognition" }]))} />
      <PageHeader eyebrow="Recognition" title="Awards & recognition" summary={summary} />

      <Section id="awards" title="Awards">
        <AwardList awards={awards} />
      </Section>

      <Section id="memberships" title="Professional memberships">
        <RoleList items={profile.memberships} />
      </Section>

      <Section id="sport" title="Schools' sports leadership">
        <RoleList items={profile.sportsLeadership} />
      </Section>
    </>
  );
}
