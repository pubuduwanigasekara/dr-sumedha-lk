import Link from "next/link";
import { profile } from "@/content/profile";
import { DesktopNav, MobileNav } from "./Nav";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-9 items-center justify-center rounded-sm bg-primary font-display text-[0.9rem] font-semibold tracking-[-0.02em] text-on-primary ${className}`}
    >
      SJ
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-bg/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-sm focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="relative mx-auto flex h-16 max-w-[1156px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex min-h-11 items-center gap-3 no-underline">
          <Monogram />
          <span className="font-display text-[1.05rem] font-semibold tracking-[-0.01em]">{profile.identity.shortName}</span>
        </Link>
        <DesktopNav />
        <MobileNav />
      </nav>
    </header>
  );
}
