import Link from "next/link";
import { profile } from "@/content/profile";
import { NAV } from "@/lib/nav";

export function Footer() {
  const { identity } = profile;
  return (
    <footer className="mt-8 border-t border-line py-10 text-[0.95rem] text-muted">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-4 sm:flex-row sm:justify-between sm:px-6">
        <div>
          <p className="font-serif text-base font-semibold text-ink">{identity.fullName}</p>
          <p>
            {identity.jobTitle} ·{" "}
            <a href={identity.worksFor.url} className="underline hover:text-accent" rel="noopener">
              sirimavo.lk
            </a>
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-accent">
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/llms.txt" className="inline-flex min-h-11 items-center hover:text-accent">
              llms.txt
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
