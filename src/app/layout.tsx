import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "@/content/profile";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { graph, personLd, websiteLd } from "@/lib/jsonld";
import { TITLE_SUFFIX } from "@/lib/seo";
import "./globals.css";

/** The whole site must be prerendered: fail the build if anything becomes request-time. */
export const ensureStatic = "navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.site.url),
  title: { default: TITLE_SUFFIX, template: `%s | ${TITLE_SUFFIX}` },
  description: profile.bio.short,
  applicationName: profile.identity.shortName,
  authors: [{ name: profile.identity.fullName, url: profile.site.url }],
  creator: profile.identity.fullName,
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  alternates: { types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#15130f" },
  ],
};

/** Design-review helper: ?accent=teal (or burgundy) previews the alternative accent. No effect without JS. */
const accentPreview = `try{var a=new URLSearchParams(location.search).get("accent");if(a==="teal"||a==="burgundy")document.documentElement.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-accent={profile.site.accent}
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentPreview }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <JsonLd data={graph(websiteLd(), personLd())} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Scripts are served only on Vercel; skipping them elsewhere avoids 404s in local/CI audits. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
