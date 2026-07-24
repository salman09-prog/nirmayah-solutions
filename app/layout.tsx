import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.niramayah.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Niramayah Solutions | Trusted Pest Control Services in Mumbai",
    template: "%s | Niramayah Solutions",
  },
  description:
    "Safe and effective pest control for homes and businesses in Mumbai, Navi Mumbai, and Thane. Book a free inspection with Niramayah Solutions today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Niramayah Solutions | Safe Pest Protection",
    description:
      "Premium family-safe pest control. Protecting homes, families and businesses with trained technicians and same-day inspections.",
    url: SITE_URL,
    siteName: "Niramayah Solutions",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Niramayah Solutions Pest Control",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Niramayah Solutions",
    url: SITE_URL,
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Niramayah Solutions",
    telephone: "+910000000000",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    url: SITE_URL,
    priceRange: "₹₹",
    areaServed: ["Mumbai", "Navi Mumbai", "Thane", "Mira Road"],
    openingHours: "Mo-Su 07:00-22:00",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          strategy="beforeInteractive"
        />
        <Script
          id="schema-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
          strategy="beforeInteractive"
        />
      </head>
      <body className="flex flex-col">
        <Nav />
        <main className="min-h-full overflow-x-hidden">{children}</main>
        <Footer />

        {/* Responsive WhatsApp Button Wrapper */}
        <div className="hidden md:block">
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
