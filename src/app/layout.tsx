import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/layout/Navbar";
import { portfolio } from "@/data/portfolio";
import { siteOrigin } from "@/lib/site";
import { getResume } from "@/lib/resume";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: { default: `${portfolio.displayName} — Developer Portfolio`, template: `%s — ${portfolio.displayName}` },
  description: portfolio.description,
  authors: [{name: portfolio.name}],
  icons: { icon: "/icon.svg" },
  alternates: siteOrigin ? { canonical: "/" } : undefined,
  openGraph: {
    title: `${portfolio.displayName} — Developer Portfolio`,
    description: portfolio.description,
    siteName: portfolio.displayName,
    url: siteOrigin,
    type: "website",
    locale: "en",
    images: siteOrigin ? [{url: "/social.png", width: 1200, height: 630, alt: `${portfolio.displayName} — Developer Portfolio`}] : undefined,
  },
  twitter: { card: "summary_large_image", title: `${portfolio.displayName} — Developer Portfolio`, description: portfolio.description, images: siteOrigin ? ["/social.png"] : undefined },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar resume={await getResume()} />
    {children}
  </body></html>;
}
