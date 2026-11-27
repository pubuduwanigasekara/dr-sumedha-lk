"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function CopyCitationButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2000);
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-surface px-3 text-sm font-medium text-ink shadow-xs transition-colors duration-150 hover:bg-hover"
    >
      <Icon name={state === "copied" ? "check" : "content_copy"} className="text-[18px]!" />
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy citation"}</span>
    </button>
  );
}
