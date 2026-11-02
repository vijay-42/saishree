import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { MaskReveal } from "@/components/common/MaskReveal";
import { Stagger, StaggerItem } from "@/components/common/Reveal";
import type { Facility } from "@/data/facilities";
import { FacilityIcon } from "./FacilityIcon";

/** Home page facilities strip on navy with gold line icons. Pass only verified facilities. */
export function FacilityBand({ items }: { items: Facility[] }) {
  return (
    <section aria-labelledby="facilities-title" className="on-dark jaali bg-navy-deep py-14 text-ivory lg:py-20">
      <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 id="facilities-title" className="display-md">
            <MaskReveal>What you’ll find here</MaskReveal>
          </h2>
          <p className="mt-5 text-[0.98rem] leading-7 text-ivory/75">The everyday things that make a stay in Shirdi easier.</p>
          <ButtonLink href="/facilities" variant="text-light" className="mt-6" icon={<ArrowRight className="size-4" />}>
            All facilities
          </ButtonLink>
        </div>
        <Stagger as="ul" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4 lg:border-l lg:border-ivory/10 lg:pl-12">
          {items.slice(0, 8).map((f) => (
            <StaggerItem as="li" key={f.name} className="text-center">
              <FacilityIcon name={f.icon} className="mx-auto size-8 text-gold" />
              <h3 className="mt-4 font-caps text-[0.8rem] uppercase tracking-[0.14em] text-ivory">{f.name}</h3>
              <p className="mt-1.5 text-[0.85rem] leading-6 text-ivory/65">{f.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
