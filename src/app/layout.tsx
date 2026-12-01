import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | تصميم تجارب التعلم والابتكار التعليمي`, template: `%s | ${site.name}` },
  description: site.tagline,
  authors: [{ name: site.name }],
  icons: { icon: asset("/icon.svg") },
  openGraph: { title: site.name, description: site.tagline, url: site.url, locale: "ar_SA", type: "website", images: [`${site.url}/og.png?v=2`] },
};
export const viewport: Viewport = { themeColor: "#263B32" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: site.name, alternateName: site.nameEn, jobTitle: site.title, url: site.url, email: `mailto:${site.email}` };
  return (
    <html lang="ar" dir="rtl">
      <body>
        <a href="#content" className="sr-only z-50 rounded-full bg-forest px-5 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">تجاوز إلى المحتوى</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
