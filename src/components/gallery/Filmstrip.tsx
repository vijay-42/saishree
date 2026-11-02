"use client";

import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Expand } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SiteImage } from "@/data/images";
import { Lightbox } from "./Lightbox";

/** Vertical scroll needed per pixel of sideways travel (lower = faster filmstrip). */
const SCROLL_RATIO = 0.5;
const DESKTOP_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function Card({ photo, i, total, onOpen, onFocus }: { photo: SiteImage; i: number; total: number; onOpen: () => void; onFocus?: (el: HTMLElement) => void }) {
  return (
    <figure className="group relative h-full shrink-0 snap-start">
      <button
        type="button"
        onClick={onOpen}
        onFocus={(e) => onFocus?.(e.currentTarget.parentElement as HTMLElement)}
        aria-label={`Open photo ${i + 1} of ${total}: ${photo.caption ?? photo.alt}`}
        className="relative block h-full w-[78vw] overflow-hidden rounded-xl bg-navy-soft sm:w-[56vw] lg:w-[min(64vh,36vw)]"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 78vw"
          loading="lazy"
          className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        <span aria-hidden="true" className="absolute right-4 top-4 inline-flex size-10 scale-75 items-center justify-center rounded-full bg-ivory/90 text-navy opacity-0 transition-all duration-500 ease-luxe group-hover:scale-100 group-hover:opacity-100">
          <Expand className="size-4" />
        </span>
      </button>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory">
        <span className="font-serif text-xl lg:text-2xl">{photo.caption}</span>
        <span className="font-serif text-lg italic text-gold-soft [font-variant-numeric:lining-nums]">{String(i + 1).padStart(2, "0")}</span>
      </figcaption>
    </figure>
  );
}

/**
 * "Inside Sai Shree" photo filmstrip.
 * Desktop: the section pins while vertical scrolling slides the photos sideways.
 * Mobile / reduced motion: a swipeable, snap-scrolling row.
 */
export function Filmstrip({ photos }: { photos: SiteImage[] }) {
  const pinned = useSyncExternalStore(subscribe, () => matchMedia(DESKTOP_QUERY).matches, () => false);
  const [viewer, setViewer] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], [0.08, 1]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !pinned) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 80));
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  // Keyboard users: when a photo that has slid off-screen receives focus,
  // scroll the page to the point where that photo is in view.
  const revealCard = (el: HTMLElement) => {
    const sec = sectionRef.current;
    if (!pinned || !sec || distance <= 0) return;
    const r = el.getBoundingClientRect();
    if (r.left >= 0 && r.right <= window.innerWidth) return;
    const target = Math.min(distance, Math.max(0, el.offsetLeft - 120));
    const scrollable = sec.offsetHeight - window.innerHeight;
    window.scrollTo({ top: sec.offsetTop + (target / distance) * scrollable });
  };

  const header = (
    <div className="container-luxe flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <h2 id="filmstrip-title" className="display-lg text-ivory">
          Inside the hotel
        </h2>
      </div>
      <div className="flex items-center gap-6">
        <span className="hidden text-[0.7rem] uppercase tracking-[0.2em] text-ivory/70 lg:inline">
          {pinned ? "Scroll to explore" : "Swipe to explore"}
        </span>
        <Link href="/gallery" className="group inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-ivory underline decoration-gold underline-offset-[0.6em]">
          Full Gallery <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  const endCard = (
    <Link
      href="/gallery"
      className="group flex h-full w-[60vw] shrink-0 snap-start flex-col items-center justify-center gap-5 border border-ivory/20 text-center text-ivory transition-colors duration-500 hover:border-gold hover:bg-navy-soft/40 sm:w-[36vw] lg:w-[22vw]"
    >
      <span className="inline-flex size-16 items-center justify-center rounded-full border border-gold text-gold transition-transform duration-500 ease-luxe group-hover:scale-110 group-hover:bg-gold group-hover:text-navy-deep">
        <ArrowRight className="size-5" aria-hidden="true" />
      </span>
      <span className="font-serif text-2xl">View full gallery</span>
    </Link>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="filmstrip-title"
      className="on-dark relative bg-navy-deep text-ivory"
      style={pinned ? { height: `calc(100vh + ${Math.round(distance * SCROLL_RATIO)}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden" : "py-20 md:py-28"}>
        {header}
        {pinned ? (
          <m.div ref={trackRef} style={{ x }} className="flex h-[52vh] gap-6 pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-10">
            {photos.map((p, i) => (
              <Card key={p.src} photo={p} i={i} total={photos.length} onOpen={() => setViewer(i)} onFocus={revealCard} />
            ))}
            {endCard}
          </m.div>
        ) : (
          <div className="mt-10 flex h-[56vw] max-h-[420px] min-h-[260px] snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 [scrollbar-width:none] md:scroll-pl-10 md:px-10">
            {photos.map((p, i) => (
              <Card key={p.src} photo={p} i={i} total={photos.length} onOpen={() => setViewer(i)} />
            ))}
            {endCard}
          </div>
        )}
        {pinned && (
          <div className="container-luxe">
            <div className="h-px w-full bg-ivory/15">
              <m.div style={{ scaleX: bar }} className="h-px origin-left bg-gold" />
            </div>
          </div>
        )}
      </div>
      <Lightbox photos={photos} index={viewer} onChange={setViewer} />
    </section>
  );
}
