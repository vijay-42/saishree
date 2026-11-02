"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Large photo + thumbnail strip for browsing room photos.
 * Arrow buttons, thumbnails, swipe (touch) and ←/→ keys all work.
 */
export function RoomPhotoBrowser({ photos, className }: { photos: SiteImage[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [viewer, setViewer] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const current = photos[index];

  const go = (next: number, d?: 1 | -1) => {
    const n = (next + photos.length) % photos.length;
    setDir(d ?? (n > index ? 1 : -1));
    setIndex(n);
    stripRef.current?.querySelectorAll("button")[n]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <div className={cn("flex min-w-0 flex-col", className)} role="region" aria-roledescription="carousel" aria-label="Room photos">
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-sand"
        tabIndex={0}
        aria-label="Use the left and right arrow keys to browse photos"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1, 1);
          if (e.key === "ArrowLeft") go(index - 1, -1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.div
            key={current.src}
            className="absolute inset-0"
            initial={{ opacity: 0, x: dir * 50, scale: 1.04 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -50 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              loading="lazy"
              className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.03]"
            />
          </m.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setViewer(index)}
          aria-label="View photo full screen"
          className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-ivory/90 text-navy shadow-lg transition-all duration-500 ease-luxe hover:scale-110 hover:bg-ivory md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <Expand className="size-4" aria-hidden="true" />
        </button>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-deep/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
          <p aria-live="polite" className="text-[0.7rem] uppercase tracking-[0.18em] text-ivory">
            <span className="mr-3 font-serif text-base italic text-gold-soft [font-variant-numeric:lining-nums]">
              {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            {current.caption}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => go(index - 1, -1)}
              aria-label="Previous photo"
              className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/40 bg-navy-deep/30 text-ivory backdrop-blur-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-navy"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1, 1)}
              aria-label="Next photo"
              className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/40 bg-navy-deep/30 text-ivory backdrop-blur-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-navy"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div ref={stripRef} className="mt-1 flex min-w-0 gap-2 overflow-x-auto p-1 pb-2 [scrollbar-width:none]">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1}: ${p.caption ?? p.alt}`}
            aria-current={i === index ? "true" : undefined}
            className={cn(
              "relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-md transition-all duration-500 md:w-24",
              i === index ? "opacity-100 ring-2 ring-gold ring-offset-2 ring-offset-surface" : "opacity-55 hover:opacity-100",
            )}
          >
            <Image src={p.src} alt="" fill sizes="96px" loading="lazy" className="object-cover" />
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={viewer} onChange={setViewer} />
    </div>
  );
}
