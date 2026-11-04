import { ArrowRight, BedDouble, Maximize2, Users } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";
import { SiteImage } from "@/components/common/SiteImage";
import type { Room } from "@/data/rooms";
import { links } from "@/data/site";

export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group flex flex-col border border-line bg-surface">
      <Link href={`/rooms/${room.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-sand" tabIndex={-1} aria-hidden="true">
        {room.image && (
          <SiteImage
            image={room.image}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-7 lg:p-8">
        <h3 className="display-md text-navy">
          <Link href={`/rooms/${room.slug}`} className="hover:underline hover:decoration-gold hover:underline-offset-4">
            {room.name}
          </Link>
        </h3>
        <p className="mt-4 text-[0.95rem] leading-7 text-muted">{room.shortDescription}</p>
        <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-line py-5 text-sm text-ink/85 xs:grid-cols-3">
          {room.capacity && (
            <div className="flex items-center gap-2">
              <Users className="size-4 text-gold" aria-hidden="true" />
              <dt className="sr-only">Guests</dt>
              <dd>{room.capacity}</dd>
            </div>
          )}
          {room.bed && (
            <div className="flex items-center gap-2">
              <BedDouble className="size-4 text-gold" aria-hidden="true" />
              <dt className="sr-only">Bed</dt>
              <dd>{room.bed}</dd>
            </div>
          )}
          {room.sizeSqFt && (
            <div className="flex items-center gap-2">
              <Maximize2 className="size-4 text-gold" aria-hidden="true" />
              <dt className="sr-only">Size</dt>
              <dd>{room.sizeSqFt} sq. ft.</dd>
            </div>
          )}
        </dl>
        {room.amenities.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.12em] text-muted">
            {room.amenities.slice(0, 4).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          <ButtonLink href={links.booking} track={`room-book:${room.slug}`} className="px-6">
            Book Now
          </ButtonLink>
          <ButtonLink href={`/rooms/${room.slug}`} variant="text" icon={<ArrowRight className="size-4" />} aria-label={`View ${room.name} details`}>
            Details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
