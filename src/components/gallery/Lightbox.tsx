"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/utils";

type Props = {
  photos: SiteImage[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
};

/**
 * Full-screen photo viewer on a native <dialog> (focus trapped, Escape closes).
 * ←/→ keys, swipe, arrows and a thumbnail strip all navigate. Focus returns to
 * whatever opened it.
 */
export function Lightbox({ photos, index, onChange }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const current = index !== null ? photos[index] : null;

  const go = (next: number, d: 1 | -1) => {
    setDir(d);
    onChange((next + photos.length) % photos.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    }
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  return (
    <dialog
      ref={dialogRef}
      onClose={() => {
        onChange(null);
        returnFocus.current?.focus();
      }}
      onKeyDown={(e) => {
        if (index === null) return;
        if (e.key === "ArrowRight") go(index + 1, 1);
        if (e.key === "ArrowLeft") go(index - 1, -1);
      }}
      aria-label="Photo viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ivory"
    >
      {current && index !== null && (
        <m.div
          className="flex h-full flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-8">
            <p className="text-xs uppercase tracking-[0.18em] text-ivory/80" aria-live="polite">
              <span className="mr-3 font-serif text-base italic text-gold-soft [font-variant-numeric:lining-nums]">
                {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline">{current.caption}</span>
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="group inline-flex size-12 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold-soft"
              aria-label="Close photo viewer"
            >
              <X className="size-5 transition-transform duration-500 group-hover:rotate-90" aria-hidden="true" />
            </button>
          </div>

          <figure className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 md:px-24">
            <div
              className="relative h-full w-full touch-pan-y overflow-hidden"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(dx) > 50 && photos.length > 1) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
              }}
            >
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <m.div
                  key={current.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, x: dir * 80, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: dir * -80, scale: 0.97 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                </m.div>
              </AnimatePresence>
            </div>
            <figcaption className="py-3 text-center text-sm text-ivory/85 sm:hidden">{current.caption ?? current.alt}</figcaption>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(index - 1, -1)}
                  className="absolute left-2 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-ivory hover:bg-ivory hover:text-navy md:inline-flex md:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1, 1)}
                  className="absolute right-2 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-ivory hover:bg-ivory hover:text-navy md:inline-flex md:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </figure>

          {photos.length > 1 && (
            <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2 [scrollbar-width:none]">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => go(i, i > index ? 1 : -1)}
                  aria-label={`Show photo ${i + 1}: ${p.caption ?? p.alt}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "relative h-12 w-16 shrink-0 overflow-hidden transition-all duration-500 md:h-14 md:w-20",
                    i === index ? "opacity-100 ring-2 ring-gold ring-offset-2 ring-offset-navy-deep" : "opacity-40 hover:opacity-90",
                  )}
                >
                  <Image src={p.src} alt="" fill sizes="80px" loading="lazy" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </m.div>
      )}
    </dialog>
  );
}
