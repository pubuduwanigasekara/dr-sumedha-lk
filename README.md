# Dr. Sumedha Jayaweera: personal website

Static Next.js 16 (App Router) site. No backend, database or CMS.

**All content lives in [`src/content/profile.ts`](src/content/profile.ts).** Pages, JSON-LD, `llms.txt`,
`llms-full.txt`, the sitemap and OG image are all generated from it.

## Design system

Styled with the [EN2H Design System](https://github.com/entwoh/our-design-system). Its foundations apply here
via the web-screen implementation in `operational-dashboards/tokens.css`:

- **Tokens:** `src/app/globals.css` maps EN2H tokens (light + dark) to Tailwind names (`bg`, `ink`, `muted`,
  `line`, `accent`, `accent-soft`, `accent-ink`, `primary`, `link`). Use those names, never raw hex.
- **Type:** Inter (body) + Inter Tight (display) via `next/font`. Google Sans is not licensed for web use.
- **Icons:** Material Symbols Outlined (wght 300), self-hosted subset in `src/assets/fonts/`. Allowed names are
  listed in `src/components/Icon.tsx`. To add one, regenerate the subset from Google Fonts with `icon_names=`.
- **Motion:** hero word reveal on the home headline, one signature glow per page (home CTA). Both respect
  `prefers-reduced-motion`; phones get the lighter variants.
- Primary buttons are EN2H Black; Light Purple `#F5EDFF` for chips and callouts; links are Link Blue, underlined.

## Commands

```bash
npm run dev            # http://localhost:3000
npm run build          # production build (fails if any route stops being static)
npm run check:content  # list every open TO_FILL / CONFIRM item in profile.ts
npm run lint
```

## Editing content

- Unknown or unapproved values are `Flag`s (`{ status: "TO_FILL" | "CONFIRM", note }`). They are **never rendered**.
  Replace the flag with the real value to publish it.
- Contact details: set `contact.email` / `contact.phone` **and** flip `contact.publish.email` / `.phone` to `true`.
- Profile links (`identity.sameAs`): replace each flag with the URL; they flow into `Person.sameAs` JSON-LD.
- Photo: `src/assets/sumedha-jayaweera.jpg` (hero, About). OG crop: `src/assets/og-crop.jpg`.
- Welcome note on Home is a first-person **draft**. Confirm the wording, then set `bio.welcomeNote.draft = false`.

## Deploy on Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. On vercel.com, choose **Add New → Project**, import the repo, and keep the framework preset **Next.js**.
3. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL = https://<your-domain>` for Production.
   It is used for canonical URLs, the sitemap, JSON-LD, `llms.txt` and OG URLs.
4. Deploy, then enable **Analytics** and **Speed Insights** in the project dashboard. The components are already installed and render only on Vercel.

### Custom domain

1. Go to **Settings → Domains**, add `example.lk` and `www.example.lk`, and choose one as primary (the other redirects).
2. At your DNS provider (for `.lk`, via the LK Domain Registry's registrar), create:
   - Apex `example.lk`: an `A` record pointing to `76.76.21.21`
   - `www`: a `CNAME` record pointing to `cname.vercel-dns.com`

   Use the values shown in Vercel if they differ.
3. Make sure `NEXT_PUBLIC_SITE_URL` matches the primary domain exactly, then redeploy.

## After going live

- [Rich Results Test](https://search.google.com/test/rich-results): run it for `/`, `/about` and `/research`.
- [Schema validator](https://validator.schema.org): paste each page URL.
- Google Search Console: verify the domain and submit `/sitemap.xml`.
- Bing Webmaster Tools: import from Search Console.
- Check `https://<domain>/llms.txt` and `/llms-full.txt`.
