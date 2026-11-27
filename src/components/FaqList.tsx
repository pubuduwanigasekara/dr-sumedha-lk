import type { Faq } from "@/content/types";

/** Native <details>: answers are in the HTML and readable without JS. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => (
        <details key={i} className="group py-2" open={i === 0}>
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 font-serif text-lg font-semibold">
            <h3 className="font-serif">{f.q}</h3>
            <span aria-hidden="true" className="text-2xl leading-none text-accent transition-transform group-open:rotate-45 motion-reduce:transition-none">
              +
            </span>
          </summary>
          <p className="pb-4 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
