/**
 * Material Symbols Outlined (EN2H icon set). Only the glyphs below are in the self-hosted subset
 * (src/assets/fonts/material-symbols-subset.woff2). To add one, regenerate the subset.
 */
export type IconName =
  | "arrow_forward"
  | "check"
  | "close"
  | "content_copy"
  | "expand_more"
  | "groups"
  | "location_on"
  | "menu"
  | "menu_book"
  | "north_east"
  | "public"
  | "school"
  | "sports_handball"
  | "workspace_premium";

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <span aria-hidden="true" className={`en-icon ${className}`}>
      {name}
    </span>
  );
}
