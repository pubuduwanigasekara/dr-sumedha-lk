/**
 * Lists every open TO_FILL / CONFIRM item in src/content/profile.ts.
 * Run: npm run check:content
 */
import { profile } from "../src/content/profile.ts";
import { isFlag, type Flag } from "../src/content/types.ts";

const found: { path: string; flag: Flag }[] = [];

function walk(v: unknown, path: string) {
  if (isFlag(v)) return void found.push({ path, flag: v });
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
  if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
}
walk(profile, "");

if (profile.bio.welcomeNote.draft) {
  found.push({ path: "bio.welcomeNote", flag: { status: "CONFIRM", note: "First-person welcome note is a DRAFT" } });
}

const pad = Math.max(...found.map((f) => f.path.length));
for (const { path, flag } of found) console.log(`${flag.status.padEnd(8)} ${path.padEnd(pad)}  ${flag.note}`);
console.log(`\n${found.length} open item(s).`);
