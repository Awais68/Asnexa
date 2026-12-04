import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import { company } from "@/content/site";
import { ThemeProvider } from "@/components/kit/ThemeProvider";
import "./globals.css";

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

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation Studio";

export const metadata: Metadata = {
  // Canonical + absolute share URLs only when the approved domain is configured.
  metadataBase: company.siteUrl ? new URL(company.siteUrl) : undefined,
  title,
  description: company.description,
  applicationName: company.name,
  alternates: company.siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    siteName: company.name,
    title,
    description: company.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: company.description,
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets data-theme on <html> before
    // first paint, so this one attribute legitimately differs from the server
    // HTML. It suppresses the warning for this element's attributes only.
    <html
      lang="en"
      data-motion="off"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
