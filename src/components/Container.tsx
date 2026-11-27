import type { ReactNode } from "react";

/** 720px for reading, 1100px for grids. 16px gutter on phones. */
export function Container({ wide = false, className = "", children }: { wide?: boolean; className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full px-4 sm:px-6 ${wide ? "max-w-[1100px]" : "max-w-[720px]"} ${className}`}>{children}</div>;
}
