"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";
import { Icon } from "./Icon";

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
            className="inline-flex min-h-11 items-center rounded-sm px-3 text-[0.95rem] font-medium text-muted no-underline transition-colors duration-150 hover:bg-hover hover:text-ink aria-[current=page]:bg-active aria-[current=page]:text-ink"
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
        className="flex size-11 cursor-pointer items-center justify-center rounded-sm border border-line bg-surface text-ink shadow-xs transition-colors duration-150 hover:bg-hover"
      >
        <Icon name="menu" className="text-[22px]! group-open:hidden" />
        <Icon name="close" className="hidden text-[22px]! group-open:inline-block" />
      </summary>
      <ul className="absolute inset-x-0 top-full border-b border-line-soft bg-surface px-4 py-2 shadow-float">
        {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={path === n.href || (n.href !== "/" && isActive(path, n.href)) ? "page" : undefined}
              className="my-0.5 flex min-h-12 items-center rounded-sm px-3 text-lg font-medium no-underline hover:bg-hover aria-[current=page]:bg-active"
            >
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
