import Hero from "@/components/sections/Hero";
import RoomStrip from "@/components/sections/RoomStrip";
import About from "@/components/sections/About";
import Highlights from "@/components/sections/Highlights";
import Gallery from "@/components/sections/Gallery";
import Amenities from "@/components/sections/Amenities";
import Location from "@/components/sections/Location";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import BookingCTA from "@/components/sections/BookingCTA";
import {
  FALLBACK_IMAGES,
  FALLBACK_AMENITIES,
  FALLBACK_REVIEWS,
} from "@/lib/data";

export const dynamic = "force-static";
export const revalidate = 3600;

async function getPageData() {
  // No DATABASE_URL → use static fallback data (Vercel / DB-less deployments)
  // To re-enable: set DATABASE_URL in your Vercel environment variables
  if (!process.env.DATABASE_URL) {
    return {
      villa: null,
      images: FALLBACK_IMAGES,
      amenities: FALLBACK_AMENITIES,
      reviews: FALLBACK_REVIEWS,
    };
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const [villa, images, amenities, reviews] = await Promise.all([
      prisma.villa.findFirst(),
      prisma.villaImage.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.amenity.findMany(),
      prisma.review.findMany({ where: { featured: true } }),
    ]);
    return { villa, images, amenities, reviews };
  } catch {
    return {
      villa: null,
      images: FALLBACK_IMAGES,
      amenities: FALLBACK_AMENITIES,
      reviews: FALLBACK_REVIEWS,
    };
  }
}

export default async function HomePage() {
  const { villa, images, amenities, reviews } = await getPageData();

  return (
    <>
      <Hero villa={villa} />
      <RoomStrip />
      <Highlights />
      <About villa={villa} />
      <Gallery images={images} />
      <Amenities amenities={amenities} />
      <Location />
      <Testimonials reviews={reviews} />
      <FAQ />
      <BookingCTA villa={villa} />
    </>
  );
}
