import Image from "next/image";
import { ArrowRight } from "lucide-react";

const ROOMS = [
  {
    name: "Infinity Pool & Terrace",
    desc: "Private 12m pool, sun loungers, tropical garden backdrop",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80&auto=format",
    badge: "The Wow Factor",
  },
  {
    name: "Master Suite",
    desc: "King bed, spa ensuite, private balcony, garden views",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&auto=format",
    badge: "Your Sanctuary",
  },
  {
    name: "Open Living Pavilion",
    desc: "Fully-equipped kitchen, AC lounge, 10-seat dining",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80&auto=format",
    badge: "Heart of the Villa",
  },
  {
    name: "3 Guest Bedrooms",
    desc: "Queen & twin en-suite rooms, ideal for families or groups",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&auto=format",
    badge: "Everyone Sleeps Well",
  },
];

export default function RoomStrip() {
  return (
    <section className="bg-[#FAFAFE] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-2 font-medium">
              Inside the Villa
            </p>
            <h2 className="font-serif text-[#1E1B2E] text-3xl lg:text-4xl leading-tight">
              Everything You Need
              <br />
              <em className="italic text-[#575086]">to Fully Unwind</em>
            </h2>
          </div>
          <a
            href="#gallery"
            className="hidden sm:flex items-center gap-1.5 text-sm text-[#575086] font-medium hover:text-[#3D3A6B] transition-colors"
          >
            See all photos <ArrowRight size={14} />
          </a>
        </div>

        {/* Cards — horizontal scroll on mobile, 4-col grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
          {ROOMS.map((room) => (
            <a
              key={room.name}
              href="#gallery"
              className="gallery-item group relative flex-none w-[75vw] sm:w-auto snap-start rounded-2xl overflow-hidden bg-[#1E1B2E] block"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="gallery-img object-cover"
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="bg-[#575086]/85 backdrop-blur-sm text-white/90 text-[10px] font-medium uppercase tracking-[0.15em] px-2.5 py-1 rounded-full">
                    {room.badge}
                  </span>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-serif text-[1.1rem] leading-snug mb-1">
                    {room.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-snug">{room.desc}</p>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile "see all" link */}
        <div className="mt-5 sm:hidden text-center">
          <a
            href="#gallery"
            className="inline-flex items-center gap-1.5 text-sm text-[#575086] font-medium"
          >
            See all photos <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
