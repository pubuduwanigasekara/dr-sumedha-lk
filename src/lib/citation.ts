import type { Book, Paper } from "@/content/types";
import { profile } from "@/content/profile";
import { yearOf } from "./dates";

/** A citation as text segments, so the UI can italicise and the copy button can use plain text. */
export type Segment = { text: string; italic?: boolean };

const author = profile.identity.citationName;

/** APA 7 style. */
export function paperCitation(p: Paper): Segment[] {
  const segs: Segment[] = [{ text: `${author} (${yearOf(p.date)}). ${p.title}. ` }];
  if (p.venueType === "monograph") {
    segs.push({ text: "In " }, { text: p.venue, italic: true });
    segs.push({ text: `. ${[p.publisher, p.place].filter(Boolean).join(", ")}.` });
  } else if (p.volume) {
    segs.push({ text: p.venue, italic: true }, { text: ", " }, { text: p.volume, italic: true });
    if (p.issue) segs.push({ text: `(${p.issue})` });
    segs.push({ text: p.pages ? `, ${p.pages}.` : "." });
  } else {
    segs.push({ text: p.venue, italic: true }, { text: "." });
  }
  if (p.doi) segs.push({ text: ` https://doi.org/${p.doi}` });
  return segs;
}

export function bookCitation(b: Book): Segment[] {
  const en = b.titleEn ? ` [${b.titleEn}]` : "";
  return [
    { text: `${author} (${b.year}). ` },
    { text: `${b.titleSi} (${b.titleRomanized})`, italic: true },
    { text: `${en}. ISBN ${b.isbn}.` },
  ];
}

export const toPlain = (segs: Segment[]) => segs.map((s) => s.text).join("");
