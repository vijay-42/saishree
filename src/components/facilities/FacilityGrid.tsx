import type { Facility } from "@/data/facilities";
import { FacilityIcon } from "./FacilityIcon";

/** Hairline grid of facilities. Pass only verified facilities. */
export function FacilityGrid({ items }: { items: Facility[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <li key={f.name} className="flex gap-5 bg-ivory p-7 lg:p-9">
          <FacilityIcon name={f.icon} className="size-7 shrink-0 text-gold" />
          <div>
            <h3 className="font-serif text-xl text-navy">{f.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{f.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
