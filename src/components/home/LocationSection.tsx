import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { CopyButton } from "@/components/common/CopyButton";
import { MaskReveal } from "@/components/common/MaskReveal";
import { ButtonLink } from "@/components/common/Button";
import { MapEmbed } from "@/components/common/MapEmbed";
import { Reveal } from "@/components/common/Reveal";
import { fullAddress, links, site } from "@/data/site";

export function LocationSection() {
  return (
    <section aria-labelledby="location-title" className="section bg-sand">
      <div className="container-luxe grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 id="location-title" className="display-lg text-navy">
            <MaskReveal>How to find us</MaskReveal>
          </h2>
          <p className="lead mt-6">
            We’re on Bayaja Bai Kote Road in Shirdi. Open the map for directions, or ask us when you book and we’ll
            explain the easiest way in from the bus stand, railway station or airport.
          </p>

          <address className="mt-10 flex gap-4 border-l border-gold pl-6 not-italic">
            <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="text-[1rem] leading-7 text-ink">
              <strong className="font-semibold text-navy">{site.name}</strong>
              <br />
              {fullAddress}
            </span>
          </address>
          <CopyButton text={`${site.name}, ${fullAddress}`} className="mt-4 pl-6" />

          <div className="mt-8 flex flex-col gap-4 xs:flex-row xs:flex-wrap">
            <ButtonLink href={links.directions} track="directions" icon={<ArrowUpRight className="size-4" />}>
              Get Directions
            </ButtonLink>
            <ButtonLink href="/location" variant="text" icon={<ArrowRight className="size-4" />}>
              Getting to Shirdi
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7 lg:self-center">
          <Reveal>
            <MapEmbed />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
