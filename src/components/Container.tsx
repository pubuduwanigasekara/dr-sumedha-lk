import type { ReactNode } from "react";

/** 720px reading column, 1076px content max (EN2H layout). 16px gutters on phones. */
export function Container({ wide = false, className = "", children }: { wide?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-6 lg:px-10 ${wide ? "max-w-[1156px]" : "max-w-[800px]"} ${className}`}>
      {children}
    </div>
  );
}
