import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { ImageReveal, Reveal } from "@/components/common/Reveal";
import { roomPhotos } from "@/data/gallery";
import { publishedRooms } from "@/data/rooms";
import { links, site } from "@/data/site";
import { RoomCard } from "./RoomCard";
import { RoomPhotoBrowser } from "./RoomPhotoBrowser";

/**
 * Room listing. Shows verified rooms as cards; until rooms are verified it
 * shows a browsable set of real room photos with clear enquiry actions
 * (no invented room types).
 */
export function RoomsShowcase() {
  if (publishedRooms.length > 0) {
    return (
      <div className={publishedRooms.length >= 3 ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-6 md:grid-cols-2"}>
        {publishedRooms.map((room) => (
          <RoomCard key={room.slug} room={room} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-12">
      <ImageReveal direction="right" className="min-w-0 p-3 md:p-4 lg:col-span-7">
        <RoomPhotoBrowser photos={roomPhotos} />
      </ImageReveal>
      <Reveal className="flex flex-col justify-center p-8 md:p-12 lg:col-span-5 lg:p-14">
        <h3 className="display-md text-navy">Ask us what’s free on your dates</h3>
        <p className="mt-6 text-[0.98rem] leading-7 text-muted">
          Our room categories and tariffs are being updated following recent property upgrades. Share your travel dates,
          number of guests and any special requirements, and our team will reply with the options available for your stay.
        </p>
        <div className="mt-9 flex flex-col gap-3">
          <ButtonLink href="/contact#enquiry" track="enquire">
            Send an enquiry
          </ButtonLink>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href={links.tel} variant="outline" className="gap-2 px-3" icon={<Phone className="size-4" />}>
              Call
            </ButtonLink>
            <ButtonLink href={links.whatsapp()} variant="outline" className="gap-2 px-3" icon={<MessageCircle className="size-4" />}>
              WhatsApp
            </ButtonLink>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Or call <a href={links.tel} className="text-navy underline decoration-gold underline-offset-4">{site.phone.display}</a>
        </p>
      </Reveal>
    </div>
  );
}
