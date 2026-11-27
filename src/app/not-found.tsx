import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-serif text-6xl font-semibold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This page could not be found</h1>
      <p className="mt-3 text-muted">The link may be out of date. Try the home page or the research list.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/research" variant="secondary">
          Research
        </ButtonLink>
      </div>
    </Container>
  );
}
