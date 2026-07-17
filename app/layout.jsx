import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://meerakapoor.in"),
  title: {
    default: `${site.name} — ${site.role}, ${site.city}`,
    template: `%s · ${site.name}`,
  },
  description: site.heroSub,
  keywords: [
    "real estate agent",
    site.name,
    site.role,
    `${site.city} property`,
    "luxury homes Bengaluru",
    "buy property Bengaluru",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://meerakapoor.in",
    siteName: site.name,
    title: `${site.name} — ${site.role}, ${site.city}`,
    description: site.heroSub,
    images: [{ url: site.heroImage, width: 2000, height: 1200, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}, ${site.city}`,
    description: site.heroSub,
    images: [site.heroImage],
  },
};

export const viewport = {
  themeColor: "#2C3E2D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    image: site.photo,
    description: site.heroSub,
    areaServed: site.city,
    telephone: site.phone,
    email: site.email,
    url: "https://meerakapoor.in",
    jobTitle: site.role,
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-cream text-charcoal">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
