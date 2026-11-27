import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** EN2H buttons: primary is EN2H Black (one per view), secondary is outlined. */
export function ButtonLink({
  href,
  variant = "primary",
  icon,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  icon?: IconName;
  children: ReactNode;
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-5 font-medium no-underline transition-colors duration-150";
  const styles =
    variant === "primary"
      ? "bg-primary text-on-primary hover:opacity-85"
      : "border border-line bg-surface text-ink shadow-xs hover:bg-hover";
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} />}
    </>
  );
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return external ? (
    <a href={href} className={`${base} ${styles}`}>
      {content}
    </a>
  ) : (
    <Link href={href} prefetch={false} className={`${base} ${styles}`}>
      {content}
    </Link>
  );
}
