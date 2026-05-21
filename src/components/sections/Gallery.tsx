import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FALLBACK_IMAGES } from "@/lib/data";
import type { VillaImageData } from "@/types";

interface GalleryProps {
  images?: VillaImageData[];
}

export default function Gallery({ images }: GalleryProps) {
  const photos = images?.length ? images : FALLBACK_IMAGES;

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#F0EEF8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
              Gallery
            </p>
            <span className="divider-gold block mb-6" />
            <h2
              className="font-serif text-[#1E1B2E]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              A Visual Journey
              <br />
              <em className="italic text-[#575086]">Through the Villa</em>
            </h2>
          </div>
        </ScrollReveal>

        {/* Gallery grid */}
        <div className="gallery-grid grid grid-cols-2 lg:grid-cols-3 gap-3">
          {photos.slice(0, 8).map((img, i) => (
            <div
              key={img.id}
              className={`gallery-item relative overflow-hidden rounded-sm bg-[#D4D0E8] ${
                i === 0
                  ? "col-span-2 lg:col-span-2 row-span-2"
                  : i === 4
                  ? "col-span-2 lg:col-span-1"
                  : ""
              }`}
              style={{
                aspectRatio:
                  i === 0 ? "16/10" : i === 4 ? "16/9" : "4/3",
              }}
            >
              <Image
                src={img.url}
                alt={img.alt}
                fill
                quality={80}
                className="object-cover gallery-img"
                sizes={
                  i === 0
                    ? "(max-width: 1024px) 100vw, 66vw"
                    : "(max-width: 768px) 50vw, 33vw"
                }
                priority={i === 0}
              />
              {/* Caption overlay */}
              {img.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">
                    {img.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
