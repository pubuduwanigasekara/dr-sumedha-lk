import { Container } from "./Container";
import { Chip } from "./Chip";

/** One h1 per page, followed by the answer-first factual summary. */
export function PageHeader({ eyebrow, title, summary }: { eyebrow?: string; title: string; summary: string }) {
  return (
    <header className="pt-12 pb-12 sm:pt-20">
      <Container>
        {eyebrow && <Chip className="mb-5">{eyebrow}</Chip>}
        <h1 className="text-4xl font-light tracking-[-0.02em] sm:text-[3.25rem]">{title}</h1>
        <p className="mt-6 text-lg text-muted sm:text-xl">{summary}</p>
      </Container>
    </header>
  );
}
