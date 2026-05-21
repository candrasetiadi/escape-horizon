import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.villa.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Escape Horizon",
      tagline: "Your Horizon Of Relaxation Awaits",
      description:
        "Nestled in the heart of Seminyak, Escape Horizon is a secluded 4-bedroom sanctuary where Bali's natural beauty meets refined luxury. Wake to the sound of tropical birds, spend languid afternoons by your private infinity pool, and watch the sun melt into the horizon from your open-air pavilion. Every detail — from hand-selected local furnishings to the lush garden — has been crafted to offer you a deeply restorative escape. Whether you're celebrating a milestone, seeking solitude, or gathering with loved ones, Escape Horizon is where time slows down and memories are made.",
      location: "Seminyak, Bali, Indonesia",
      whatsapp: "+6281234567890",
      airbnbUrl: "https://airbnb.com/rooms/placeholder",
    },
  });

  await prisma.villaImage.createMany({
    skipDuplicates: true,
    data: [
      {
        url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=85&auto=format",
        alt: "Escape Horizon private infinity pool surrounded by tropical garden in Seminyak Bali at golden hour",
        caption: "Private Infinity Pool",
        sortOrder: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80&auto=format",
        alt: "Luxurious outdoor pool deck with sun loungers and tropical palm trees",
        caption: "Pool Deck",
        sortOrder: 2,
      },
      {
        url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&auto=format",
        alt: "Spacious master bedroom with king bed, natural linen and tropical garden view",
        caption: "Master Bedroom",
        sortOrder: 3,
      },
      {
        url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&auto=format",
        alt: "Modern en-suite bathroom with freestanding bathtub and outdoor garden shower",
        caption: "En-Suite Bathroom",
        sortOrder: 4,
      },
      {
        url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80&auto=format",
        alt: "Open-air outdoor dining pavilion with wooden table set amid tropical garden",
        caption: "Outdoor Dining",
        sortOrder: 5,
      },
      {
        url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80&auto=format",
        alt: "Elegant open-plan living room with rattan furniture and lush garden views",
        caption: "Living Room",
        sortOrder: 6,
      },
      {
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format",
        alt: "Lush tropical rice terrace landscape near Seminyak Bali",
        caption: "Tropical Surroundings",
        sortOrder: 7,
      },
      {
        url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80&auto=format",
        alt: "Luxury villa exterior with tropical garden and infinity pool at dusk",
        caption: "Villa Exterior",
        sortOrder: 8,
      },
    ],
  });

  await prisma.amenity.createMany({
    skipDuplicates: true,
    data: [
      { name: "Private Infinity Pool", icon: "Waves", category: "outdoor" },
      { name: "Free High-Speed WiFi", icon: "Wifi", category: "indoor" },
      { name: "Air Conditioning", icon: "Wind", category: "indoor" },
      { name: "Full Kitchen", icon: "ChefHat", category: "indoor" },
      { name: "Outdoor Dining", icon: "UtensilsCrossed", category: "outdoor" },
      { name: "Daily Housekeeping", icon: "Sparkles", category: "service" },
      { name: "Airport Transfer", icon: "Car", category: "service" },
      { name: "Smart TV", icon: "Tv", category: "indoor" },
      { name: "Outdoor Shower", icon: "Droplets", category: "outdoor" },
      { name: "BBQ Facilities", icon: "Flame", category: "outdoor" },
      { name: "Tropical Garden", icon: "Leaf", category: "outdoor" },
      { name: "Coffee & Tea Bar", icon: "Coffee", category: "indoor" },
    ],
  });

  await prisma.review.createMany({
    skipDuplicates: true,
    data: [
      {
        name: "Sarah M.",
        country: "Australia",
        rating: 5,
        comment:
          "Absolutely stunning villa. The infinity pool at sunset was unreal — we didn't want to leave. The team arranged everything seamlessly via WhatsApp and the villa was spotlessly clean on arrival. Already planning our return trip.",
        platform: "Airbnb",
        featured: true,
      },
      {
        name: "Thomas & Lisa K.",
        country: "Germany",
        rating: 5,
        comment:
          "We celebrated our anniversary here and it exceeded every expectation. The tropical garden, the beautiful pool, the thoughtful furnishings — Escape Horizon truly lives up to its name. A horizon of pure relaxation.",
        platform: "Airbnb",
        featured: true,
      },
      {
        name: "Jessica R.",
        country: "United States",
        rating: 5,
        comment:
          "The team was incredibly responsive on WhatsApp from the very first message. The villa itself is a dream — four beautifully appointed bedrooms, a gorgeous pool and more privacy than we expected in Seminyak. Highly recommend!",
        platform: "Direct",
        featured: true,
      },
    ],
  });

  console.log("✅ Seed completed successfully");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
