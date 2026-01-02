import "@/app/globals.css";

import type { Metadata } from "next";
import { ThemeProvider } from "@/components/contexts/theme-provider";
import FloatingBar from "@/components/ui/floating-bar";
import { inter } from "@/lib/fonts";

/* =========================
   SEO + METADATA
   ========================= */
export const metadata: Metadata = {
  title: {
    default: "I-Master Apple Expert | iPhone Repair Raipur",
    template: "%s | I-Master Apple Expert",
  },
  description:
    "I-Master Apple Expert is a premium iPhone, Apple & Samsung repair service center in Raipur. Trusted by 4.8★ Google rated customers. One-stop solution for all mobile repairs.",
  keywords: [
    "iPhone repair Raipur",
    "Apple service center Raipur",
    "iPhone screen replacement Raipur",
    "iPhone battery replacement Raipur",
    "Samsung repair Raipur",
    "Mobile repair Lal Ganga Mall",
    "Apple expert Raipur",
  ],
  metadataBase: new URL("https://imasterrepairs.com"),
  authors: [{ name: "I-Master Apple Expert" }],
  openGraph: {
    title: "I-Master Apple Expert | Premium Mobile Repair in Raipur",
    description:
      "One-stop solution for iPhone, Apple, Samsung & premium smartphone repairs in Raipur.",
    url: "https://imasterrepairs.com",
    siteName: "I-Master Apple Expert",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "I-Master Apple Expert",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "I-Master Apple Expert",
    description:
      "Trusted iPhone & Apple device repair center in Raipur.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

/* =========================
   ROOT LAYOUT
   ========================= */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background antialiased`}>
        <ThemeProvider>
          {/* PAGE CONTENT */}
          {children}

          {/* FLOATING CALL / WHATSAPP / MAP BAR */}
          <FloatingBar />

          {/* LOCAL BUSINESS SCHEMA */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "name": "I-Master Apple Expert",
                "image": "https://imasterrepairs.com/og-image.jpg",
                "url": "https://imasterrepairs.com",
                "telephone": "+91-9329698674",
                "priceRange": "₹₹",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress":
                    "Shop No-57, Lal Ganga Shopping Mall, Great Eastern Rd",
                  "addressLocality": "Raipur",
                  "addressRegion": "Chhattisgarh",
                  "postalCode": "492001",
                  "addressCountry": "IN",
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 21.2448831,
                  "longitude": 81.6392395,
                },
                "openingHours": "Mo-Su 10:30-20:30",
                "sameAs": [
                  "https://www.google.com/maps/place/SHOP+NO+-57,+LAL+GANGA+SHOPPING+MALL,+Great+Eastern+Rd,+Raipur,+Chhattisgarh+492001",
                ],
              }),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
