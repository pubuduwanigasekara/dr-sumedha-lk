import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/sumedha-jayaweera.jpg";
import { profile } from "@/content/profile";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { AwardList } from "@/components/AwardList";
import { Citation } from "@/components/Citation";
import { JsonLd } from "@/components/JsonLd";
import { bookCitation, paperCitation } from "@/lib/citation";
import { formatDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";
import { graph, ids } from "@/lib/jsonld";

export const metadata = buildMetadata({ description: profile.bio.summary, path: "/" });

export default function Home() {
  const { identity, bio, stats, pillars } = profile;
  const featured = profile.awards.filter((a) => a.featured);
  const latestPaper = [...profile.papers].sort((a, b) => b.date.localeCompare(a.date))[0];
  const latestBook = [...profile.books].sort((a, b) => b.year - a.year)[0];

  return (
    <>
      <JsonLd
        data={graph({
          "@type": "WebPage",
          "@id": `${profile.site.url}/#webpage`,
          url: profile.site.url,
          name: identity.shortName,
          isPartOf: { "@id": ids.website },
          about: { "@id": ids.person },
          primaryImageOfPage: `${profile.site.url}/opengraph-image`,
        })}
      />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="pt-10 pb-12 sm:pt-16 sm:pb-16">
        <Container wide className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <div>
            <p className="mb-4 text-sm font-medium tracking-wide text-accent uppercase">
              {identity.service.abbreviation} {identity.service.grade} · Colombo, Sri Lanka
            </p>
            <h1 id="hero-heading" className="text-[2.6rem] font-semibold sm:text-6xl">
              {identity.shortName}
            </h1>
            <p className="mt-4 text-xl sm:text-2xl">
              Principal,{" "}
              <a href={identity.worksFor.url} className="underline decoration-line hover:decoration-accent" rel="noopener">
                {identity.worksFor.name}
              </a>
            </p>
            {/* Alternates kept in profile.identity.taglines.alternates */}
            <p className="mt-5 font-serif text-2xl text-accent italic sm:text-[1.75rem]">{identity.taglines.default}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Invite to speak or train</ButtonLink>
              <ButtonLink href="/research" variant="secondary">
                Read her research
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[420px]">
            <Image
              src={photo}
              alt={identity.photo.alt}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 420px, calc(100vw - 32px)"
              className="h-auto w-full rounded-2xl shadow-[0_18px_40px_-18px_rgb(28_28_30/0.35)]"
            />
          </div>
        </Container>
      </section>

      {/* Answer-first summary + stats */}
      <section aria-label="At a glance" className="border-t border-line py-12 sm:py-14">
        <Container wide>
          <p className="max-w-[720px] text-lg sm:text-xl">{bio.summary}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-l-2 border-accent pl-4">
                <dt className="text-[0.95rem] text-muted">{s.label}</dt>
                <dd className="font-serif text-4xl font-semibold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* [DRAFT — confirm with Dr. Sumedha] first-person welcome note */}
      <section aria-label="Welcome" className="border-t border-line py-12 sm:py-16">
        <Container>
          <figure>
            <blockquote className="space-y-4 font-serif text-xl leading-relaxed sm:text-2xl">
              {bio.welcomeNote.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-5 text-muted">— {identity.shortName}</figcaption>
          </figure>
        </Container>
      </section>

      <Section id="work" title="What she works on" wide>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.id}>
              <Link
                href={p.href}
                prefetch={false}
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-6 no-underline transition-colors hover:border-accent motion-reduce:transition-none"
              >
                <h3 className="text-xl font-semibold group-hover:text-accent">{p.title}</h3>
                <p className="mt-2 flex-1 text-[0.975rem] text-muted">{p.summary}</p>
                <span aria-hidden="true" className="mt-4 text-accent">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="recognition" title="Recognition">
        <AwardList awards={featured} />
        <p className="mt-6">
          <Link href="/recognition" prefetch={false} className="font-medium text-accent underline">
            All {profile.awards.length} awards and roles
          </Link>
        </p>
      </Section>

      <Section id="research" title="Latest research">
        <article>
          <p className="text-sm text-muted">
            Journal paper · <time dateTime={latestPaper.date}>{formatDate(latestPaper.date, true)}</time>
          </p>
          <h3 className="mt-1 text-xl font-semibold">{latestPaper.title}</h3>
          <Citation segments={paperCitation(latestPaper)} />
        </article>
        <article className="mt-10">
          <p className="text-sm text-muted">
            Book (Sinhala) · <time dateTime={String(latestBook.year)}>{latestBook.year}</time>
          </p>
          <h3 className="mt-1 text-xl font-semibold">
            <span lang="si">{latestBook.titleSi}</span>{" "}
            <span className="font-normal text-muted">
              ({latestBook.titleRomanized}
              {latestBook.titleEn ? `, “${latestBook.titleEn}”` : ""})
            </span>
          </h3>
          <Citation segments={bookCitation(latestBook)} />
        </article>
        <p className="mt-8">
          <Link href="/research" prefetch={false} className="font-medium text-accent underline">
            All books and papers
          </Link>
        </p>
      </Section>

      <section aria-labelledby="cta-heading" className="border-t border-line bg-accent-soft py-14 sm:py-16">
        <Container className="text-center">
          <h2 id="cta-heading" className="text-2xl font-semibold sm:text-3xl">
            Invite {identity.shortName} to speak or lead training
          </h2>
          <p className="mt-3 text-muted">
            Keynotes, principal and teacher development, and education leadership programmes.
          </p>
          <div className="mt-7 flex justify-center">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
