import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import localFont from "next/font/local";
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

// EN2H web typography: Inter (UI/body) + Inter Tight (display). Google Sans is not licensed for web use.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
// Material Symbols Outlined, subset to the icons in components/Icon.tsx (3 KB).
const icons = localFont({
  src: "../assets/fonts/material-symbols-subset.woff2",
  variable: "--font-icons",
  display: "block",
  weight: "300",
});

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
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#191919" },
  ],
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${icons.variable}`}>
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
