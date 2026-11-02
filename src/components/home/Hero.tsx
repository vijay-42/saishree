import type { CSSProperties } from "react";
import { HeroCarousel } from "./HeroSlideshow";
import { StayPlanner } from "./StayPlanner";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  return (
    <>
      <HeroCarousel />

      {/* Plan-your-stay bar: overlaps the hero on desktop, sits below it on mobile */}
      <div className="relative z-10 bg-ivory lg:bg-transparent">
        <div className="container-luxe pt-8 lg:-mt-24 lg:pt-0">
          <div className="enter" style={delay(1.05)}>
            <p className="mb-3 text-[0.68rem] font-caps uppercase tracking-[0.22em] text-gold-ink lg:text-gold-soft">
              Plan your stay
            </p>
            <StayPlanner />
          </div>
        </div>
      </div>
    </>
  );
}
