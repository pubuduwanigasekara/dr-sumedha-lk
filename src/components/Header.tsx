import Link from "next/link";
import { profile } from "@/content/profile";
import { DesktopNav, MobileNav } from "./Nav";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-9 items-center justify-center rounded-md bg-accent font-serif text-[0.95rem] font-semibold tracking-tight text-on-accent ${className}`}
    >
      SJ
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="relative mx-auto flex h-16 max-w-[1100px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-3 no-underline">
          <Monogram />
          <span className="font-serif text-lg font-semibold leading-none">{profile.identity.shortName}</span>
        </Link>
        <DesktopNav />
        <MobileNav />
      </nav>
    </header>
  );
}
