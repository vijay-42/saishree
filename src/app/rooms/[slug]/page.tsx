import { BedDouble, Check, Maximize2, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/common/Button";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { SiteImage } from "@/components/common/SiteImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRoom, publishedRooms } from "@/data/rooms";
import { links } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { hotelRoomSchema } from "@/lib/schema";

/**
 * Room detail pages are generated only for rooms marked `verified: true`
 * in src/data/rooms.ts. Static export needs at least one path, so while no
 * room is verified a placeholder path renders the 404 page; the postbuild
 * script (scripts/check-links.mjs) deletes it from out/.
 */
export const dynamicParams = false;

const PLACEHOLDER = "__no-verified-rooms__";

export function generateStaticParams() {
  return publishedRooms.length > 0 ? publishedRooms.map((r) => ({ slug: r.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return { title: "Room not found", robots: { index: false } };
  return buildMetadata({
    title: `${room.name} | Sai Shree Hotel Shirdi`,
    description: `${room.shortDescription} Enquire about the ${room.name} at Sai Shree Hotel, Shirdi.`.slice(0, 160),
    path: `/rooms/${room.slug}`,
    image: room.image ?? undefined,
  });
}

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  return (
    <>
      <PageHero
        eyebrow="Rooms"
        title={room.name}
        crumbs={[
          { name: "Rooms", path: "/rooms" },
          { name: room.name, path: `/rooms/${room.slug}` },
        ]}
        intro={<p>{room.shortDescription}</p>}
      />

      <section className="section">
        <div className="container-luxe grid gap-10 lg:grid-cols-12">
          {room.image && (
            <figure className="lg:col-span-7">
              <SiteImage image={room.image} sizes="(min-width: 1024px) 58vw, 100vw" />
            </figure>
          )}
          <div className={room.image ? "lg:col-span-5" : "lg:col-span-8"}>
            <dl className="grid grid-cols-1 gap-4 border-y border-line py-6 xs:grid-cols-3">
              {room.capacity && (
                <div className="flex items-center gap-2"><Users className="size-4 text-gold" aria-hidden="true" /><dt className="sr-only">Guests</dt><dd>{room.capacity}</dd></div>
              )}
              {room.bed && (
                <div className="flex items-center gap-2"><BedDouble className="size-4 text-gold" aria-hidden="true" /><dt className="sr-only">Bed</dt><dd>{room.bed}</dd></div>
              )}
              {room.sizeSqFt && (
                <div className="flex items-center gap-2"><Maximize2 className="size-4 text-gold" aria-hidden="true" /><dt className="sr-only">Size</dt><dd>{room.sizeSqFt} sq. ft.</dd></div>
              )}
            </dl>
            <div className="prose-luxe mt-8">
              {room.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {room.amenities.length > 0 && (
              <>
                <h2 className="mt-10 font-caps text-[0.72rem] uppercase tracking-[0.22em] text-gold-ink">In the room</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[0.98rem]">
                      <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={links.booking} track={`room-book:${room.slug}`}>
                Book Now
              </ButtonLink>
              <ButtonLink href={`/contact?room=${room.slug}#enquiry`} variant="outline" track={`room-enquiry:${room.slug}`}>
                Enquire About This Room
              </ButtonLink>
              <ButtonLink href={links.whatsapp(`Namaste, I would like to enquire about the ${room.name} at Sai Shree Hotel.`)} variant="outline">
                WhatsApp Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCta />
      <JsonLd data={hotelRoomSchema(room)} />
    </>
  );
}
