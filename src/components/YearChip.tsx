export function YearChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-sm font-medium tabular-nums text-accent-ink">
      {children}
    </span>
  );
}
