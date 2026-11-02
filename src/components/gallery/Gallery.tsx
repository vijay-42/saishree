"use client";

import { AnimatePresence, m } from "framer-motion";
import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { GalleryCategory, GalleryImage } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

type Props = {
  images: GalleryImage[];
  categories?: GalleryCategory[];
  /** Show category filter buttons (gallery page). */
  filterable?: boolean;
};

/** Editorial masonry gallery with animated filters, hover captions and a full-screen viewer. */
export function Gallery({ images, categories = [], filterable = false }: Props) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const visible = filter === "All" ? images : images.filter((i) => i.category === filter);

  return (
    <>
      {filterable && categories.length > 1 && (
          <div role="group" aria-label="Filter photos by category" className="mb-10 flex flex-wrap gap-2">
            {(["All", ...categories] as const).map((c) => {
              const on = filter === c;
              const count = c === "All" ? images.length : images.filter((i) => i.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "relative min-h-11 rounded-full border px-5 text-[0.72rem] font-caps uppercase tracking-[0.18em] transition-colors duration-300",
                    on ? "border-navy text-ivory" : "border-line text-navy hover:border-navy",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("absolute inset-0 origin-left bg-navy transition-transform duration-500 ease-luxe", on ? "scale-x-100" : "scale-x-0")}
                  />
                  <span className="relative">
                    {c} <span className={cn("ml-1 font-normal", on ? "text-gold-soft" : "text-muted")}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
      )}

      <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
        <AnimatePresence mode="popLayout">
          {visible.map((img, i) => (
            <m.li
              key={img.src}
              className="break-inside-avoid"
              data-reveal=""
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <figure>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden bg-sand"
                  aria-label={`Open photo: ${img.caption ?? img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.06]"
                  />
                  {/* Hover / focus overlay */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent p-5 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <span className="translate-y-4 transition-transform duration-500 ease-luxe group-hover:translate-y-0">
                      <span className="block text-[0.66rem] uppercase tracking-[0.2em] text-gold-soft">{img.category}</span>
                      <span className="mt-1 block font-serif text-xl text-ivory">{img.caption}</span>
                    </span>
                    <span className="absolute right-4 top-4 inline-flex size-10 scale-75 items-center justify-center rounded-full bg-ivory/90 text-navy transition-transform duration-500 ease-luxe group-hover:scale-100">
                      <Expand className="size-4" />
                    </span>
                  </span>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs uppercase tracking-[0.16em] text-muted">
                  <span>{img.caption}</span>
                  <span className="text-gold-ink">{img.category}</span>
                </figcaption>
              </figure>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <Lightbox photos={visible} index={index} onChange={setIndex} />
    </>
  );
}
