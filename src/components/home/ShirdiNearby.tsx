import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";
import { KnotMark } from "@/components/common/KnotDivider";
import { MaskReveal } from "@/components/common/MaskReveal";
import { NextAarti } from "@/components/common/NextAarti";
import { Stagger, StaggerItem } from "@/components/common/Reveal";
import { attractions } from "@/data/attractions";

/** Four sacred sites, each linking to the travel guide. Distances show only once measured. */
export function ShirdiNearby() {
  const sites = attractions.slice(0, 4);
  return (
    <section aria-labelledby="nearby-title" className="on-dark jaali section bg-navy text-ivory">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="nearby-title" className="display-lg">
              <MaskReveal>Shirdi, close by</MaskReveal>
            </h2>
            <p className="lead mt-6">
              The places most guests visit during their stay. Our travel guide has the history of each, the daily aarti
              times and tips for darshan.
            </p>
          </div>
          <NextAarti className="shrink-0 rounded-full border border-ivory/20 px-5 py-3 text-sm text-ivory/85 hover:border-gold hover:text-ivory" />
        </div>

        <Stagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {sites.map((site, i) => (
            <StaggerItem as="li" key={site.name}>
              <Link
                href="/shirdi-travel-guide#sacred-sites"
                className="group flex h-full flex-col rounded-2xl border border-ivory/12 bg-navy-deep/40 p-7 transition-[border-color,background-color,transform] duration-500 ease-luxe hover:-translate-y-1 hover:border-gold/50 hover:bg-navy-deep/70"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg text-gold-soft">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <h3 className="mt-10 font-serif text-[1.65rem] leading-tight text-ivory">{site.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-ivory/70">{site.summary}</p>
                {site.distanceFromHotel && (
                  <p className="mt-auto flex items-center gap-2 pt-6 font-caps text-[0.75rem] uppercase tracking-[0.18em] text-gold-soft">
                    <KnotMark className="size-3" />
                    {site.distanceFromHotel} from the hotel
                  </p>
                )}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <ButtonLink href="/shirdi-travel-guide" variant="text-light" className="mt-12" icon={<ArrowRight className="size-4" />}>
          Read the Shirdi guide
        </ButtonLink>
      </div>
    </section>
  );
}
