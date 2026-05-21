import type { VillaImageData, AmenityData, ReviewData } from "@/types";

export const VILLA_STATS = [
  { value: "2–8", label: "Guests", icon: "Users" },
  { value: "4", label: "Bedrooms", icon: "BedDouble" },
  { value: "1", label: "Private Pool", icon: "Waves" },
  { value: "Seminyak", label: "Bali", icon: "MapPin" },
] as const;

export const FALLBACK_IMAGES: VillaImageData[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=85&auto=format",
    alt: "Escape Horizon private infinity pool surrounded by tropical garden in Seminyak Bali at golden hour",
    caption: "Private Infinity Pool",
    sortOrder: 1,
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80&auto=format",
    alt: "Luxurious outdoor pool deck with sun loungers and tropical palm trees",
    caption: "Pool Deck",
    sortOrder: 2,
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&auto=format",
    alt: "Spacious master bedroom with king bed, natural linen and tropical garden view",
    caption: "Master Bedroom",
    sortOrder: 3,
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&auto=format",
    alt: "Modern en-suite bathroom with freestanding bathtub and outdoor garden shower",
    caption: "En-Suite Bathroom",
    sortOrder: 4,
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80&auto=format",
    alt: "Open-air outdoor dining pavilion with wooden table set amid tropical garden",
    caption: "Outdoor Dining",
    sortOrder: 5,
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80&auto=format",
    alt: "Elegant open-plan living room with rattan furniture and lush garden views",
    caption: "Living Room",
    sortOrder: 6,
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format",
    alt: "Lush tropical rice terrace landscape near Seminyak Bali",
    caption: "Tropical Surroundings",
    sortOrder: 7,
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80&auto=format",
    alt: "Luxury villa exterior with tropical garden and infinity pool at dusk",
    caption: "Villa Exterior",
    sortOrder: 8,
  },
];

export const FALLBACK_AMENITIES: AmenityData[] = [
  { id: 1, name: "Private Infinity Pool", icon: "Waves", category: "outdoor" },
  { id: 2, name: "Free High-Speed WiFi", icon: "Wifi", category: "indoor" },
  { id: 3, name: "Air Conditioning", icon: "Wind", category: "indoor" },
  { id: 4, name: "Full Kitchen", icon: "ChefHat", category: "indoor" },
  { id: 5, name: "Outdoor Dining", icon: "UtensilsCrossed", category: "outdoor" },
  { id: 6, name: "Daily Housekeeping", icon: "Sparkles", category: "service" },
  { id: 7, name: "Airport Transfer", icon: "Car", category: "service" },
  { id: 8, name: "Smart TV", icon: "Tv", category: "indoor" },
  { id: 9, name: "Outdoor Shower", icon: "Droplets", category: "outdoor" },
  { id: 10, name: "BBQ Facilities", icon: "Flame", category: "outdoor" },
  { id: 11, name: "Tropical Garden", icon: "Leaf", category: "outdoor" },
  { id: 12, name: "Coffee & Tea Bar", icon: "Coffee", category: "indoor" },
];

export const FALLBACK_REVIEWS: ReviewData[] = [
  {
    id: 1,
    name: "Sarah M.",
    country: "Australia",
    rating: 5,
    comment:
      "Absolutely stunning villa. The infinity pool at sunset was unreal — we didn't want to leave. The team arranged everything seamlessly via WhatsApp and the villa was spotlessly clean on arrival. Already planning our return trip.",
    platform: "Airbnb",
    featured: true,
  },
  {
    id: 2,
    name: "Thomas & Lisa K.",
    country: "Germany",
    rating: 5,
    comment:
      "We celebrated our anniversary here and it exceeded every expectation. The tropical garden, the beautiful pool, the thoughtful furnishings — Escape Horizon truly lives up to its name. A horizon of pure relaxation.",
    platform: "Airbnb",
    featured: true,
  },
  {
    id: 3,
    name: "Jessica R.",
    country: "United States",
    rating: 5,
    comment:
      "The team was incredibly responsive on WhatsApp from the very first message. The villa itself is a dream — four beautifully appointed bedrooms, a gorgeous pool and more privacy than we expected in Seminyak. Highly recommend!",
    platform: "Direct",
    featured: true,
  },
];

export const NEARBY_ATTRACTIONS = [
  { name: "Seminyak Beach", distance: "5 min walk", icon: "Waves" },
  { name: "Potato Head Beach Club", distance: "8 min drive", icon: "Music" },
  { name: "Petitenget Temple", distance: "10 min drive", icon: "Landmark" },
  { name: "Seminyak Square Shopping", distance: "3 min walk", icon: "ShoppingBag" },
  { name: "Ku De Ta / Merah Putih", distance: "12 min drive", icon: "UtensilsCrossed" },
  { name: "Ngurah Rai Airport", distance: "30 min drive", icon: "Plane" },
];

export const FAQ_ITEMS = [
  {
    question: "How many guests can Escape Horizon accommodate?",
    answer:
      "Escape Horizon comfortably accommodates between 2 and 8 guests across its 4 beautifully appointed bedrooms, each with a private en-suite bathroom.",
  },
  {
    question: "Where exactly is the villa located?",
    answer:
      "The villa is located in Seminyak, one of Bali's most vibrant and prestigious neighbourhoods on the island's west coast. It is a short walk from Seminyak Beach and within easy reach of top restaurants, beach clubs, and boutiques.",
  },
  {
    question: "Does the villa have a private pool?",
    answer:
      "Yes, Escape Horizon features a private infinity pool exclusively for villa guests. The pool area includes sun loungers, outdoor shower, and a shaded terrace — perfect for long, lazy afternoons.",
  },
  {
    question: "How do I book? What are the payment options?",
    answer:
      "You can book directly via WhatsApp for the best available rates and personalised service, or instantly via our Airbnb listing which offers flexible payment options. Direct bookings typically receive complimentary early check-in or late check-out (subject to availability).",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Standard check-in is at 14:00 (2 PM) and check-out is at 12:00 (12 noon). Early check-in and late check-out can often be arranged — please message us on WhatsApp to confirm.",
  },
  {
    question: "Is daily housekeeping included?",
    answer:
      "Yes, daily housekeeping including linen changes and fresh towels is included with every stay. Our team ensures the villa is immaculate throughout your visit.",
  },
];
