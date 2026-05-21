import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/ui/FloatingWA";
import { LodgingBusinessJsonLd, FaqJsonLd } from "@/components/JsonLd";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://escapehorizon.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Escape Horizon — Luxury Private Villa in Seminyak, Bali",
    template: "%s | Escape Horizon Bali",
  },
  description:
    "Escape Horizon is a 4-bedroom luxury private villa in Seminyak, Bali with a private infinity pool, sleeping 2–8 guests. Book via WhatsApp or Airbnb. Your Horizon Of Relaxation Awaits.",
  keywords: [
    "luxury villa bali",
    "private villa seminyak",
    "villa rental bali",
    "seminyak villa bali",
    "4 bedroom villa bali",
    "bali private pool villa",
    "escape horizon bali",
    "luxury accommodation bali",
    "villa seminyak airbnb",
    "bali family villa",
    "private villa infinity pool bali",
    "villa holiday bali seminyak",
    "seminyak luxury stay",
    "bali holiday villa rental",
  ],
  authors: [{ name: "Escape Horizon", url: BASE_URL }],
  creator: "Escape Horizon",
  publisher: "Escape Horizon",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Escape Horizon — Luxury Private Villa in Seminyak, Bali",
    description:
      "4-bedroom private villa with infinity pool in Seminyak, Bali. Accommodates 2–8 guests. Elevate your getaway.",
    url: BASE_URL,
    siteName: "Escape Horizon",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Escape Horizon luxury villa pool in Seminyak Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Escape Horizon — Luxury Villa in Seminyak, Bali",
    description:
      "Your Horizon Of Relaxation Awaits. Private 4-bedroom villa with infinity pool in Seminyak, Bali.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <head>
        <LodgingBusinessJsonLd />
        <FaqJsonLd />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWA />
      </body>
    </html>
  );
}
