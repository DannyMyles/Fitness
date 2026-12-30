import type { Metadata } from "next";
import { Kumbh_Sans, Kanit } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/ui/SiteChrome";
import AuthProvider from "./providers/AuthProvider";
import RevealObserver from "@/components/ui/RevealObserver";
import { SiteProvider } from "@/components/site/SiteProvider";
import { getSite } from "@/app/lib/site";
import { SHARE_IMAGES } from '@/app/lib/shareImage';

const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const SITE_NAME = "Marksila254";
const DEFAULT_DESCRIPTION =
  "Transform your fitness journey with Marksila254. Expert personal training, group fitness classes, nutrition guidance, and professional workout programs tailored to your goals in Nairobi, Kenya.";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const name = site.name || SITE_NAME;
  const title = `${name} | ${site.tagline || 'Professional Fitness Instructor & Personal Trainer'}`;
  const description = site.settings.seo?.description || DEFAULT_DESCRIPTION;
  return {
    metadataBase: new URL(APP_URL),
    title: { default: title, template: `%s | ${name}` },
    description,
    keywords: "fitness trainer, personal trainer, gym, workout, weight loss, muscle building, fitness classes, corporate wellness, team building, Kenya",
    icons: { icon: '/images/logo.svg' },
    manifest: '/site.webmanifest',
    robots: { index: true, follow: true },
    openGraph: { type: 'website', siteName: name, title, description, url: APP_URL, locale: 'en_KE', images: SHARE_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: SHARE_IMAGES.map((i) => i.url) },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSite();
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    description: site.settings.seo?.description || DEFAULT_DESCRIPTION,
    url: APP_URL,
    image: `${APP_URL}/images/logo.svg`,
    telephone: site.contactPhone ?? undefined,
    email: site.contactEmail ?? undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location?.split(',')[0] || 'Nairobi',
      addressCountry: 'KE',
    },
    sameAs: Object.values(site.settings.social ?? {}).filter(Boolean),
  };
  return (
    <html lang="en" className={`${kumbhSans.variable} ${kanit.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logo.svg" type="image/svg+xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Lets CSS hide .reveal content only when JS is running to reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-[#0E0E0E] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <AuthProvider>
          <SiteProvider site={site}>
            <SiteChrome>{children}</SiteChrome>
          </SiteProvider>
          <RevealObserver />
        </AuthProvider>
      </body>
    </html>
  );
}

