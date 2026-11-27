import { type Segment, toPlain } from "@/lib/citation";
import { CopyCitationButton } from "./CopyCitationButton";

/** EN2H callout: Light Purple block, bold label, no border. */
export function Citation({ segments }: { segments: Segment[] }) {
  return (
    <div className="mt-4 rounded-sm bg-accent-soft p-4 sm:p-5">
      <p className="text-[0.95rem] leading-relaxed">
        <strong className="font-semibold">Cite (APA): </strong>
        {segments.map((s, i) => (s.italic ? <i key={i}>{s.text}</i> : <span key={i}>{s.text}</span>))}
      </p>
      <div className="mt-3">
        <CopyCitationButton text={toPlain(segments)} />
      </div>
    </div>
  );
}
