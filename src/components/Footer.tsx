import Link from "next/link";
import { profile } from "@/content/profile";
import { NAV } from "@/lib/nav";

export function Footer() {
  const { identity } = profile;
  return (
    <footer className="border-t border-line-soft py-10 text-[0.95rem] text-muted">
      <div className="mx-auto flex max-w-[1156px] flex-col gap-6 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-10">
        <div>
          <p className="font-display text-base font-semibold text-ink">{identity.fullName}</p>
          <p className="mt-1">
            {identity.jobTitle} ·{" "}
            <a href={identity.worksFor.url} className="link" rel="noopener">
              sirimavo.lk
            </a>
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-1 gap-y-1 sm:justify-end">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="inline-flex min-h-11 items-center rounded-sm px-2 hover:bg-hover hover:text-ink">
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/llms.txt" className="inline-flex min-h-11 items-center rounded-sm px-2 hover:bg-hover hover:text-ink">
              llms.txt
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
