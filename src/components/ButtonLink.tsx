import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, variant = "primary", children }: { href: string; variant?: "primary" | "secondary"; children: ReactNode }) {
  const base = "inline-flex min-h-12 items-center justify-center rounded-md px-5 font-medium no-underline transition-colors motion-reduce:transition-none";
  const styles =
    variant === "primary"
      ? "bg-accent text-on-accent hover:opacity-90"
      : "border border-line text-ink hover:border-accent hover:text-accent";
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return external ? (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  ) : (
    <Link href={href} prefetch={false} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
