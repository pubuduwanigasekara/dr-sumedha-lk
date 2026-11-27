import { type Segment, toPlain } from "@/lib/citation";
import { CopyCitationButton } from "./CopyCitationButton";

export function Citation({ segments }: { segments: Segment[] }) {
  return (
    <div className="mt-4 rounded-lg bg-accent-soft/50 p-4">
      <p className="text-[0.95rem] leading-relaxed">
        <span className="sr-only">Citation (APA): </span>
        {segments.map((s, i) => (s.italic ? <i key={i}>{s.text}</i> : <span key={i}>{s.text}</span>))}
      </p>
      <div className="mt-3">
        <CopyCitationButton text={toPlain(segments)} />
      </div>
    </div>
  );
}
