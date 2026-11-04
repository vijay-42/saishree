import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { links } from "@/data/site";

/** Sticky bottom bar on phones/tablets: Call · WhatsApp · Book Now. */
export function MobileActionBar() {
  const item =
    "flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-[0.66rem] font-caps uppercase tracking-[0.16em]";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <a href={links.tel} data-track="call" className={`${item} text-navy`}>
        <Phone className="size-5" aria-hidden="true" />
        Call
      </a>
      <a
        href={links.whatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp"
        className={`${item} border-x border-line text-navy`}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        WhatsApp
      </a>
      <a href={links.booking} target="_blank" rel="noopener noreferrer" data-track="book" className={`${item} bg-navy text-ivory`}>
        <CalendarCheck className="size-5" aria-hidden="true" />
        Book Now
      </a>
    </nav>
  );
}
