import type { Faq } from "@/content/types";
import { Icon } from "./Icon";

/** Native <details>: answers are in the HTML and readable without JS. Chevron rotates 180° (EN2H motion). */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line-soft rounded-sm border border-line-soft bg-surface shadow-card">
      {faqs.map((f, i) => (
        <details key={i} className="group px-4 sm:px-5" open={i === 0}>
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3">
            <h3 className="font-sans text-[1.05rem] font-semibold">{f.q}</h3>
            <Icon
              name="expand_more"
              className="shrink-0 text-[22px]! text-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="pb-5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
