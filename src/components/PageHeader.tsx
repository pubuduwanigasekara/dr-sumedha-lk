import { Container } from "./Container";

/** One h1 per page, followed by the answer-first factual summary. */
export function PageHeader({ eyebrow, title, summary }: { eyebrow?: string; title: string; summary: string }) {
  return (
    <header className="pt-12 pb-10 sm:pt-16">
      <Container>
        {eyebrow && <p className="mb-3 text-sm font-medium tracking-wide text-accent uppercase">{eyebrow}</p>}
        <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg text-muted sm:text-xl">{summary}</p>
      </Container>
    </header>
  );
}
