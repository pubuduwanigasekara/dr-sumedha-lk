import type { ReactNode } from "react";

/** EN2H category label: Light Purple chip with deep purple text. */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-ink ${className}`}
    >
      {children}
    </span>
  );
}
