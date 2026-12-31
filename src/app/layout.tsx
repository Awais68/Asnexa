import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { company } from "@/content/site";
import { ThemeProvider, ScrollTopOnNavigate } from "@/components/kit";
import { SiteWidgets } from "@/pf/components/site-widgets";
import { DEFAULT_OG_IMAGE } from "@/pf/lib/seo";
import { siteGraph } from "@/pf/lib/schema";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import "./globals.css";

/* ── Type ───────────────────────────────────────────────────
   One pairing for the whole site, both from Adobe's Source superfamily:
   drawn by type designers for long reading, with the irregular, calligraphic
   detail that the stock "startup" pairings (Inter, Manrope, Space Grotesk,
   Fraunces) smooth away. Serif for headings, sans for UI and body.
   The ported portfolio pages read the same two variables (see pf.css), so
   every route shares one voice. */
const display = Source_Serif_4({
  variable: "--font-serif-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
const body = Source_Sans_3({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
});
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const fontVariables = [display.variable, body.variable, mono.variable].join(" ");

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation";
const ogDescription = company.ogDescription;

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
    description: ogDescription,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: ogDescription,
    images: [DEFAULT_OG_IMAGE.url],
  },
  verification: {
    other: { "msvalidate.01": "6EE6999F54C6DCF0775C127CBC3527E3" },
  },
  // Private previews stay out of search indexes until release is approved.
  robots: company.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  // One entry per theme: the browser chrome follows the active one instead of
  // being pinned to the light surface.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8FF" },
    { media: "(prefers-color-scheme: dark)", color: "#151A28" },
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
        <ThemeProvider>
          <ScrollTopOnNavigate />
          {children}
          <SiteWidgets />
        </ThemeProvider>
      </body>
    </html>
  );
}
