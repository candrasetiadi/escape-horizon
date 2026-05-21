import { FAQ_ITEMS } from "@/lib/data";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://escapehorizon.com";
const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_URL ?? "https://airbnb.com/rooms/placeholder";

export function LodgingBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${BASE_URL}/#villa`,
    name: "Escape Horizon",
    alternateName: "Escape Horizon Bali Villa",
    description:
      "Escape Horizon is a luxury 4-bedroom private villa in Seminyak, Bali with a private infinity pool, accommodating 2–8 guests. Your Horizon Of Relaxation Awaits.",
    url: BASE_URL,
    telephone: "+62812XXXXXXXX",
    image: `${BASE_URL}/og-image.jpg`,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Seminyak",
      addressLocality: "Seminyak",
      addressRegion: "Bali",
      postalCode: "80361",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -8.6878,
      longitude: 115.1567,
    },
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Infinity Pool",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air Conditioning",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Free WiFi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Full Kitchen",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Outdoor Dining",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Daily Housekeeping",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Airport Transfer",
        value: true,
      },
    ],
    numberOfRooms: 4,
    occupancy: {
      "@type": "QuantitativeValue",
      minValue: 2,
      maxValue: 8,
    },
    checkinTime: "14:00",
    checkoutTime: "12:00",
    sameAs: [AIRBNB_URL, "https://instagram.com/escapehorizonbali"],
    hasMap: "https://maps.google.com/?q=Seminyak,+Bali",
    touristType: [
      "Couples",
      "Families",
      "Groups",
      "Honeymoon",
      "Luxury travellers",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
