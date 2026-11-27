import type { Award } from "@/content/types";
import { YearChip } from "./YearChip";

export function AwardList({ awards }: { awards: Award[] }) {
  return (
    <ul className="divide-y divide-line-soft rounded-sm border border-line-soft bg-surface shadow-card">
      {awards.map((a, i) => (
        <li key={i} className="flex items-start gap-4 px-4 py-4 sm:px-5">
          <YearChip>{a.year}</YearChip>
          <div>
            <p className="font-medium">{a.title}</p>
            <p className="text-[0.95rem] text-muted">{a.issuer}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
