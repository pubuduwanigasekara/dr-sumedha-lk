import Image from "next/image";
import photo from "@/assets/sumedha-jayaweera.jpg";
import { profile } from "@/content/profile";
import { isFlag } from "@/content/types";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd, graph, profilePageLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";

const description =
  "Biography of Dr. Sumedha Jayaweera, Principal of Sirimavo Bandaranaike Vidyalaya: education, PhD research, career timeline from teacher to SLEAS Class I principal, and frequently asked questions.";

export const metadata = buildMetadata({ title: "About", description, path: "/about" });

export default function AboutPage() {
  const { identity, bio } = profile;
  return (
    <>
      <JsonLd data={graph(profilePageLd("/about"), faqLd(), breadcrumbLd([{ name: "About", path: "/about" }]))} />
      <PageHeader eyebrow="About" title={`About ${identity.shortName}`} summary={bio.short} />

      <Section id="biography" title="Biography">
        <figure className="mb-8 sm:float-right sm:mb-4 sm:ml-8 sm:w-56">
          <Image
            src={photo}
            alt={identity.photo.alt}
            sizes="(min-width: 640px) 224px, calc(100vw - 32px)"
            className="h-auto w-full rounded-xl shadow-[0_12px_30px_-14px_rgb(28_28_30/0.35)]"
          />
          <figcaption className="mt-2 text-sm text-muted">{identity.fullName}</figcaption>
        </figure>
        <div className="space-y-5">
          {bio.long.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="roles" title="Current positions">
        <ul className="space-y-4">
          {profile.currentRoles.map((r) => (
            <li key={r.title + r.organisation} className="border-l-2 border-line pl-4">
              <p className="font-medium">{r.title}</p>
              <p className="text-muted">
                {r.organisation}
                {r.location ? `, ${r.location}` : ""}
                {r.start && (
                  <>
                    {" · since "}
                    <time dateTime={r.start}>{formatDate(r.start)}</time>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="career" title="Career">
        <Timeline roles={profile.career} />
      </Section>

      <Section id="education" title="Education">
        <ul className="divide-y divide-line border-y border-line">
          {profile.education.map((q) => (
            <li key={q.award} className="py-4">
              <p className="font-medium">{q.award}</p>
              <p className="text-muted">
                {[
                  isFlag(q.institution) ? null : q.institution,
                  q.medium && `${q.medium} medium`,
                  q.honours,
                  q.year && !isFlag(q.year) ? q.year : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-xl font-semibold">Professional development programmes</h3>
        <ul className="mt-4 space-y-3">
          {profile.professionalDevelopment.map((x) => (
            <li key={x.title}>
              <span className="font-medium">{x.title}</span>
              <span className="text-muted">
                {" "}
                · {x.host}, {x.place}
                {x.sponsor ? ` · funded by the ${x.sponsor}` : ""}
                {x.detail ? ` · ${x.detail}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" title="Frequently asked questions">
        <FaqList faqs={profile.faqs} />
      </Section>
    </>
  );
}
