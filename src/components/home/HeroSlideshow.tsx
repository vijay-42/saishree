"use client";

import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Pause, Phone, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ButtonLink } from "@/components/common/Button";
import { SiteImage } from "@/components/common/SiteImage";
import { images, type SiteImage as SiteImageData } from "@/data/images";
import { links } from "@/data/site";
import { cn } from "@/lib/utils";

const SLIDE_MS = 8000;

type Cta = { label: string; href: string; track?: string; icon?: ReactNode };

export type HeroBanner = {
  /** Short label shown on the slide tab. */
  tab: string;
  photo: SiteImageData;
  objectPosition?: string;
  eyebrow: string;
  /** Headline: plain part, then a short accent set in gold italic on its own line. */
  title: string;
  accent: string;
  text: string;
  primary: Cta;
  secondary: Cta;
};

/**
 * Home page banners. Keep the copy plain, specific and true: no claims the
 * hotel hasn't confirmed (distances, timings, prices). See src/data/site.ts.
 */
export const heroBanners: HeroBanner[] = [
  {
    tab: "Welcome",
    photo: images.roomWideView,
    objectPosition: "55% 62%",
    eyebrow: "Sai Shree Hotel · Shirdi",
    title: "A home on",
    accent: "Bayajabai’s road.",
    text: "Our road is named after the devotee who fed Sai Baba in his first years in Shirdi. We look after our guests in that same spirit.",
    primary: { label: "See the rooms", href: "/rooms", icon: <ArrowRight className="size-4" /> },
    secondary: { label: "Our story", href: "/our-heritage" },
  },
  {
    tab: "Rooms",
    photo: images.roomMaroonLinen,
    objectPosition: "50% 60%",
    eyebrow: "Rooms",
    title: "Rest well",
    accent: "between aartis.",
    text: "Clean, quiet rooms for pilgrims, couples and families. Tell us your dates and we’ll suggest the right one.",
    primary: { label: "See the rooms", href: "/rooms", icon: <ArrowRight className="size-4" /> },
    secondary: { label: "Send an enquiry", href: "/contact#enquiry", track: "enquire" },
  },
  {
    tab: "Booking",
    photo: images.roomOliveLinen,
    objectPosition: "50% 60%",
    eyebrow: "Booking",
    title: "Book with",
    accent: "a real person.",
    text: "Call or message us on WhatsApp. Someone at the hotel will check your dates and help you choose a room.",
    primary: { label: "WhatsApp us", href: links.whatsapp(), track: "whatsapp", icon: <MessageCircle className="size-4" /> },
    secondary: { label: "Call us", href: links.tel, track: "call", icon: <Phone className="size-4" /> },
  },
  {
    tab: "Darshan",
    photo: images.roomBedWardrobe,
    objectPosition: "50% 55%",
    eyebrow: "Plan your visit",
    title: "Plan your",
    accent: "darshan.",
    text: "Aarti times, the sacred sites and how to reach Shirdi. Our guide answers what first-time visitors ask us most.",
    primary: { label: "Read the guide", href: "/shirdi-travel-guide", icon: <ArrowRight className="size-4" /> },
    secondary: { label: "Find us", href: "/location" },
  },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");
const roundBtn =
  "inline-flex size-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-navy";

/**
 * Home page banner carousel: each slide has its own photo, headline and buttons.
 * - First photo is the LCP image; the others mount 1.5 s later.
 * - Pause/play control (WCAG 2.2.2); never auto-plays with reduced motion; pauses while the tab is hidden.
 * - Tabs, arrow buttons, keyboard arrows and touch swipe.
 * - Slides share one grid cell, so the banner height never jumps between slides.
 */
export function HeroCarousel({ banners = heroBanners }: { banners?: HeroBanner[] }) {
  const [active, setActive] = useState(0);
  // Bumped each time a slide is shown, so its entrance animation replays.
  const [stamps, setStamps] = useState(() => banners.map(() => 0));
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const swipeX = useRef<number | null>(null);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const t = setTimeout(() => {
      sync();
      setReady(true);
    }, 1500);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const count = banners.length;
  const running = ready && playing && !reduced && count > 1;

  const show = (i: number) => {
    const next = (i + count) % count;
    setActive(next);
    setStamps((s) => s.map((v, j) => (j === next ? v + 1 : v)));
  };

  useEffect(() => {
    if (!running) return;
    let timer = setTimeout(function tick() {
      if (document.hidden) {
        timer = setTimeout(tick, SLIDE_MS);
        return;
      }
      const next = (active + 1) % count;
      setActive(next);
      setStamps((s) => s.map((v, j) => (j === next ? v + 1 : v)));
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [running, active, count]);

  return (
    <section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="on-dark relative isolate flex min-h-[92svh] items-end overflow-hidden bg-navy-deep text-ivory lg:min-h-[96svh]"
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") swipeX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return;
        const dx = e.clientX - swipeX.current;
        swipeX.current = null;
        if (Math.abs(dx) > 60) show(active + (dx < 0 ? 1 : -1));
      }}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        if (!(e.target as HTMLElement).closest("[data-hero-controls]")) return;
        e.preventDefault();
        show(active + (e.key === "ArrowRight" ? 1 : -1));
      }}
    >
      {/* Photos: background layer, drifting gently on scroll */}
      <div className="hero-drift absolute inset-0 -z-20">
        {banners.map((b, i) => {
          if (i > 0 && !ready) return null;
          const on = i === active;
          return (
            <div
              key={b.photo.src}
              aria-hidden="true"
              className={cn("absolute inset-0 transition-opacity duration-[1400ms] ease-luxe", on ? "opacity-100" : "opacity-0")}
            >
              <div key={stamps[i]} className="kenburns absolute inset-0">
                <SiteImage image={b.photo} fill priority={i === 0} sizes="100vw" objectPosition={b.objectPosition} />
              </div>
            </div>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/65 to-navy-deep/25 md:bg-gradient-to-r md:from-navy-deep/90 md:via-navy-deep/50 md:to-navy-deep/10"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-deep/70 to-transparent" />

      <div className="hero-content-out container-luxe pb-10 pt-36 md:pb-16 lg:pb-36 lg:pt-44">
        {/* All slides share one grid cell so the height stays constant */}
        <div className="grid">
          {banners.map((b, i) => {
            const on = i === active;
            const s = stamps[i] === 0 ? 0.1 : 0.15;
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={b.tab}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${b.tab}`}
                aria-hidden={!on}
                inert={!on}
                className={cn(
                  "max-w-2xl [grid-area:1/1] transition-[opacity,visibility] duration-500 ease-luxe",
                  on ? "visible opacity-100" : "invisible opacity-0",
                )}
              >
                <div key={stamps[i]}>
                  <Title id={i === 0 ? "hero-title" : undefined}>
                    <span className="eyebrow enter" style={delay(s)}>
                      {b.eyebrow}
                    </span>
                    <span className="display-xl enter mt-6 block" style={delay(s + 0.08)}>
                      {b.title}{" "}
                      <em className="block font-normal italic text-gold-soft">{b.accent}</em>
                    </span>
                  </Title>
                  <p className="lead enter mt-7 max-w-lg" style={delay(s + 0.16)}>
                    {b.text}
                  </p>
                  <div className="enter mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap" style={delay(s + 0.24)}>
                    <ButtonLink href={b.primary.href} variant="gold" track={b.primary.track} icon={b.primary.icon}>
                      {b.primary.label}
                    </ButtonLink>
                    <ButtonLink href={b.secondary.href} variant="outline-light" track={b.secondary.track} icon={b.secondary.icon}>
                      {b.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {count > 1 && (
          <div
            data-hero-controls
            className="enter mt-12 flex items-center justify-between gap-6 border-t border-ivory/15 pt-5 md:mt-16"
            style={delay(0.5)}
          >
            <div className="flex flex-1 items-stretch gap-3 md:gap-6">
              {banners.map((b, i) => {
                const on = i === active;
                return (
                  <button
                    key={b.tab}
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`Show slide ${i + 1}: ${b.tab}`}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "group flex min-h-11 flex-1 flex-col justify-center gap-2 text-left transition-colors md:max-w-40",
                      on ? "text-ivory" : "text-ivory/55 hover:text-ivory",
                    )}
                  >
                    <span className="relative block h-px w-full overflow-hidden bg-ivory/20">
                      <span
                        key={on ? `bar-${stamps[i]}-${running}` : "idle"}
                        className={cn("absolute inset-y-0 left-0 w-full origin-left bg-gold", on ? "scale-x-100" : "scale-x-0")}
                        style={on && running ? { animation: `line-grow ${SLIDE_MS}ms linear both` } : undefined}
                      />
                    </span>
                    <span className="flex items-baseline gap-2 font-caps text-[0.72rem] uppercase tracking-[0.18em]">
                      <span className={cn("font-serif text-base tracking-normal", on && "text-gold-soft")}>{pad(i + 1)}</span>
                      <span className="hidden sm:inline">{b.tab}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <p aria-live="polite" className="sr-only">
                Slide {active + 1} of {count}: {banners[active].tab}
              </p>
              <button type="button" onClick={() => show(active - 1)} aria-label="Previous slide" className={cn(roundBtn, "max-sm:hidden")}>
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => show(active + 1)} aria-label="Next slide" className={cn(roundBtn, "max-sm:hidden")}>
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={running ? "Pause slideshow" : "Play slideshow"}
                disabled={reduced}
                className={cn(roundBtn, "disabled:hidden")}
              >
                {running ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
