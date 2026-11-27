import { profile } from "@/content/profile";
import { isFlag } from "@/content/types";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, graph, ids } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const summary = `${profile.identity.shortName} accepts invitations to speak, to lead principal and teacher training, and to contribute to education leadership programmes. Official correspondence can be addressed to her office at Sirimavo Bandaranaike Vidyalaya, Colombo 07.`;

export const metadata = buildMetadata({ title: "Contact", description: summary, path: "/contact" });

const TOPICS = [
  "Keynotes and conference talks on school leadership",
  "Professional development for principals and education administrators",
  "Teacher training, including English-medium science",
  "Global education and international school partnerships",
  "Student well-being and school sport",
];

export default function ContactPage() {
  const { contact, identity } = profile;
  const email = contact.publish.email && !isFlag(contact.email) ? contact.email : null;
  const phone = contact.publish.phone && !isFlag(contact.phone) ? contact.phone : null;

  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "ContactPage", url: `${profile.site.url}/contact`, about: { "@id": ids.person } },
          breadcrumbLd([{ name: "Contact", path: "/contact" }]),
        )}
      />
      <PageHeader eyebrow="Contact" title="Contact & invitations" summary={summary} />

      <Section id="invite" title="Speaking and training invitations">
        <p>Dr. Jayaweera speaks and trains on:</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-accent">
          {TOPICS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-6 text-muted">
          Please include the event or programme, the audience, the date and location, and the language (English or
          Sinhala).
        </p>
        {email && (
          <div className="mt-8">
            <ButtonLink href={`mailto:${email}?subject=${encodeURIComponent("Invitation for Dr. Sumedha Jayaweera")}`}>
              Email {email}
            </ButtonLink>
          </div>
        )}
      </Section>

      <Section id="official" title="Official contact">
        <address className="not-italic">
          <p className="font-medium">{contact.official.label}</p>
          {contact.official.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {phone && (
            <p className="mt-3">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-accent underline">
                {phone}
              </a>
            </p>
          )}
          <p className="mt-3">
            <a href={contact.official.url} className="inline-flex min-h-11 items-center text-accent underline" rel="noopener">
              {identity.worksFor.name} website
            </a>
          </p>
        </address>
      </Section>
    </>
  );
}
