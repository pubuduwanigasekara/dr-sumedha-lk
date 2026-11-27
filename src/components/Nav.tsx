"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";


const isActive = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

export function DesktopNav() {
  const path = usePathname();
  return (
    <ul className="hidden items-center gap-1 md:flex">
      {NAV.map((n) => (
        <li key={n.href}>
          <Link
            href={n.href}
            aria-current={isActive(path, n.href) ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-md px-3 text-[0.95rem] text-muted no-underline hover:text-ink aria-[current=page]:text-accent aria-[current=page]:font-medium"
          >
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * <details>-based menu: fully usable without JavaScript.
 * `key={path}` re-mounts it after client navigation so it closes.
 */
export function MobileNav() {
  const path = usePathname();
  return (
    <details key={path} className="group md:hidden">
      <summary
        aria-label="Menu"
        className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md text-ink hover:bg-accent-soft"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="group-open:hidden">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="hidden group-open:block">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </summary>
      <ul className="absolute inset-x-0 top-full border-b border-line bg-bg px-4 py-2 shadow-sm">
        {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={path === n.href || (n.href !== "/" && isActive(path, n.href)) ? "page" : undefined}
              className="flex min-h-12 items-center border-b border-line text-lg no-underline last:border-0 aria-[current=page]:text-accent aria-[current=page]:font-medium"
            >
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
