import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { company } from "@/content/site";
import { ThemeProvider } from "@/components/kit/ThemeProvider";
import { DEFAULT_OG_IMAGE } from "@/pf/lib/seo";
import { siteGraph } from "@/pf/lib/schema";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import "./globals.css";

/* ── Asnexa home-page families ───────────────────────────── */
const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});
const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

/* ── Families for the pages ported from the portfolio. The scoped token
      block in pf.css points --font-display / -sans / -mono at these inside
      the [data-pf] subtree, so both type systems coexist. ─────────────── */
/* `preload: false`: these three are declared here because `[data-pf]` can
   appear under any route (ported pages, /services/[slug], error pages), but
   the Asnexa pages never render a glyph in them. Without the flag Next emits
   a <link rel="preload"> for each on EVERY page, and those requests compete
   with the hero photograph for the first round trips. The files are still
   self-hosted and still fetched the moment a pf page needs them. */
const pfDisplay = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
const pfBody = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
/* The pf deck's mono is the same family as the Asnexa one. It used to be a
   second JetBrains_Mono() call, which downloaded and preloaded an identical
   woff2 under a second hash; pf.css now points --font-mono at
   --font-jetbrains instead. */

const fontVariables = [
  display.variable,
  body.variable,
  mono.variable,
  pfDisplay.variable,
  pfBody.variable,
].join(" ");

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation";

export const metadata: Metadata = {
  // Every relative canonical / og:url / og:image resolves against this.
  metadataBase: new URL(company.siteUrl),
  // Pages set only their own part ("About"); the template adds the brand once.
  // A page whose title already carries the brand must use { absolute }.
  title: { default: title, template: `%s | ${company.name}` },
  description: company.metaDescription,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title,
    description: company.metaDescription,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: company.metaDescription,
    images: [DEFAULT_OG_IMAGE.url],
  },
  // Private previews stay out of search indexes until release is approved.
  robots: company.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  // One entry per theme: the browser chrome follows the active one instead of
  // being pinned to the light surface.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8FF" },
    { media: "(prefers-color-scheme: dark)", color: "#060B1A" },
  ],
  width: "device-width",
  initialScale: 1,
  // Makes env(safe-area-inset-*) non-zero, which the portfolio's floating
  // launchers rely on to clear the iOS home indicator.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets the theme attributes on
    // <html> before first paint, so they legitimately differ from the server
    // HTML. It suppresses the warning for this element's attributes only.
    <html lang="en" data-motion="off" suppressHydrationWarning className={`${fontVariables} antialiased`}>
      <head>
        {/*
          Every photograph on the site is served by Unsplash's imgix CDN, and
          the hero's first slide is the LCP element. Its <link rel="preload">
          is emitted by next/image, but the browser still has to do DNS, TCP
          and TLS to a brand-new origin before that preload can start, which
          on mobile is most of the hero's render delay. Warming the socket in
          the document head takes that handshake off the critical path.
        */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-dvh">
        {/* Site-wide structured data: Organization + WebSite, once per page. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteGraph()) }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
