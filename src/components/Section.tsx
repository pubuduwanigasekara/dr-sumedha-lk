import type { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  id,
  title,
  intro,
  wide = false,
  children,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-12 sm:py-16">
      <Container wide={wide}>
        <h2 id={headingId} className="text-2xl font-semibold sm:text-3xl">
          {title}
        </h2>
        {intro && <div className="mt-3 text-muted">{intro}</div>}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
