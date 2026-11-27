import type { Role } from "@/content/types";
import { formatDate } from "@/lib/dates";

function When({ role }: { role: Role }) {
  if (!role.start) return <span>{role.durationNote}</span>;
  return (
    <>
      <time dateTime={role.start}>{formatDate(role.start)}</time> –{" "}
      {role.end === "present" || !role.end ? "present" : <time dateTime={role.end}>{formatDate(role.end)}</time>}
    </>
  );
}

/** Vertical career timeline, most recent first. */
export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative border-l border-line pl-6">
      {[...roles].reverse().map((r, i) => (
        <li key={i} className="relative pb-9 last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute -left-[31px] top-1.5 size-3.5 rounded-full border-2 ${
              r.end === "present" ? "border-accent bg-accent" : "border-line-active bg-surface"
            }`}
          />
          <p className="text-sm font-medium tabular-nums text-muted">
            <When role={r} />
          </p>
          <h3 className="mt-1 font-sans text-lg font-semibold">{r.title}</h3>
          <p>
            {r.organisation}
            {r.location ? `, ${r.location}` : ""}
          </p>
          {r.detail && <p className="mt-1 text-muted">{r.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
