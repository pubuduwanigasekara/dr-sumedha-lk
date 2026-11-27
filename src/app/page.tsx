import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/sumedha-jayaweera.jpg";
import { profile } from "@/content/profile";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { AwardList } from "@/components/AwardList";
import { Citation } from "@/components/Citation";
import { Chip } from "@/components/Chip";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { bookCitation, paperCitation } from "@/lib/citation";
import { formatDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";
import { graph, ids } from "@/lib/jsonld";

export const metadata = buildMetadata({ description: profile.bio.summary, path: "/" });

const PILLAR_ICONS: Record<string, IconName> = {
  leadership: "school",
  research: "menu_book",
  development: "groups",
  global: "public",
  wellbeing: "sports_handball",
};

export default function Home() {
  const { identity, bio, stats, pillars } = profile;
  const featured = profile.awards.filter((a) => a.featured);
  const latestPaper = [...profile.papers].sort((a, b) => b.date.localeCompare(a.date))[0];
  const latestBook = [...profile.books].sort((a, b) => b.year - a.year)[0];
  const nameWords = identity.shortName.split(" ");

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
      <section aria-labelledby="hero-heading" className="pt-10 pb-14 sm:pt-20 sm:pb-20">
        <Container wide className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <Chip>
              {identity.service.abbreviation} {identity.service.grade} · Colombo, Sri Lanka
            </Chip>
            <h1
              id="hero-heading"
              aria-label={identity.shortName}
              className="mt-6 text-[2.75rem] font-light leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
            >
              {nameWords.map((w, i) => (
                <span key={w} aria-hidden="true">
                  <span className="hero-word" style={{ animationDelay: `${i * 80}ms` }}>
                    {w}
                  </span>
                  {i < nameWords.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="mt-6 text-xl text-muted sm:text-[1.4rem]">
              Principal,{" "}
              <a href={identity.worksFor.url} className="link" rel="noopener">
                {identity.worksFor.name}
              </a>
            </p>
            {/* Alternates kept in profile.identity.taglines.alternates */}
            <p className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] sm:text-[1.75rem]">
              {identity.taglines.default}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" icon="arrow_forward">
                Invite to speak or train
              </ButtonLink>
              <ButtonLink href="/research" variant="secondary">
                Read her research
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[440px]">
            <Image
              src={photo}
              alt={identity.photo.alt}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 440px, calc(100vw - 32px)"
              className="h-auto w-full rounded-md border border-line-soft shadow-float"
            />
          </div>
        </Container>
      </section>

      {/* Answer-first summary + key numbers */}
      <section aria-label="At a glance" className="border-t border-line-soft py-12 sm:py-16">
        <Container wide>
          <p className="max-w-[760px] text-lg sm:text-xl">{bio.summary}</p>
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse justify-end rounded-sm border border-line-soft bg-surface p-4 shadow-card sm:p-5"
              >
                <dt className="mt-1 text-[0.95rem] leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-medium tracking-[-0.02em] tabular-nums sm:text-[2.6rem]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* [DRAFT — confirm with Dr. Sumedha] first-person welcome note */}
      <section aria-label="Welcome" className="py-4 sm:py-8">
        <Container>
          <figure className="rounded-lg bg-accent-soft px-6 py-8 sm:px-10 sm:py-10">
            <blockquote className="space-y-4 font-display text-xl font-light leading-relaxed tracking-[-0.01em] sm:text-2xl">
              {bio.welcomeNote.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-5 font-medium text-accent-ink">{identity.shortName}</figcaption>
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
                className="group flex h-full flex-col rounded-sm border border-line-soft bg-surface p-6 no-underline shadow-card transition-shadow duration-100 hover:shadow-card-hover"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-sm bg-accent-soft text-accent-ink">
                  <Icon name={PILLAR_ICONS[p.id] ?? "school"} className="text-[22px]" />
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-[0.975rem] text-muted">{p.summary}</p>
                <Icon
                  name="arrow_forward"
                  className="mt-5 text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="recognition" title="Recognition">
        <AwardList awards={featured} />
        <p className="mt-6">
          <Link href="/recognition" prefetch={false} className="link font-medium">
            All {profile.awards.length} awards and roles
          </Link>
        </p>
      </Section>

      <Section id="research" title="Latest research">
        <article>
          <p className="text-sm font-medium text-muted">
            Journal paper · <time dateTime={latestPaper.date}>{formatDate(latestPaper.date, true)}</time>
          </p>
          <h3 className="mt-1 font-sans text-xl font-semibold">{latestPaper.title}</h3>
          <Citation segments={paperCitation(latestPaper)} />
        </article>
        <article className="mt-10">
          <p className="text-sm font-medium text-muted">
            Book (Sinhala) · <time dateTime={String(latestBook.year)}>{latestBook.year}</time>
          </p>
          <h3 className="mt-1 font-sans text-xl font-semibold">
            <span lang="si">{latestBook.titleSi}</span>{" "}
            <span className="font-normal text-muted">
              ({latestBook.titleRomanized}
              {latestBook.titleEn ? `, “${latestBook.titleEn}”` : ""})
            </span>
          </h3>
          <Citation segments={bookCitation(latestBook)} />
        </article>
        <p className="mt-8">
          <Link href="/research" prefetch={false} className="link font-medium">
            All books and papers
          </Link>
        </p>
      </Section>

      {/* The one signature glow element on this page (EN2H §8.1) */}
      <section aria-labelledby="cta-heading" className="py-14 sm:py-20">
        <Container>
          <div className="glow-box">
            <div className="rounded-[23px] bg-surface px-6 py-10 text-center sm:px-12 sm:py-12">
              <h2 id="cta-heading" className="text-2xl font-semibold tracking-[-0.01em] sm:text-3xl">
                Invite {identity.shortName} to speak or lead training
              </h2>
              <p className="mt-3 text-muted">
                Keynotes, principal and teacher development, and education leadership programmes.
              </p>
              <div className="mt-7 flex justify-center">
                <ButtonLink href="/contact" icon="arrow_forward">
                  Get in touch
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
