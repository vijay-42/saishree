import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "./Button";
import { KnotDivider } from "./KnotDivider";
import { Reveal } from "./Reveal";
import { links, site } from "@/data/site";

type Props = {
  title?: string;
  text?: string;
};

/** Closing call-to-action band used at the end of most pages. */
export function EnquiryCta({
  title = "Tell us your dates. We’ll do the rest.",
  text = "Book online in a few clicks, or call, WhatsApp or send an enquiry and someone at the hotel will get back to you.",
}: Props) {
  return (
    <section aria-labelledby="enquiry-cta-title" className="on-dark jaali relative overflow-hidden bg-navy text-ivory">
      <Reveal className="container-luxe relative py-16 text-center lg:py-20">
        <p className="font-caps text-[0.8rem] uppercase tracking-[0.24em] text-gold-soft">Om Sai Ram</p>
        <KnotDivider className="mt-5" />
        <h2 id="enquiry-cta-title" className="display-lg mx-auto mt-8 max-w-3xl">
          {title}
        </h2>
        <p className="lead mx-auto mt-6 max-w-xl">{text}</p>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={links.booking} variant="gold" track="book" icon={<ArrowRight className="size-4" />}>
            Book Now
          </ButtonLink>
          <ButtonLink href="/contact#enquiry" variant="outline-light" track="enquire">
            Send an enquiry
          </ButtonLink>
          <ButtonLink href={links.whatsapp()} variant="outline-light" track="whatsapp" icon={<MessageCircle className="size-4" />}>
            WhatsApp us
          </ButtonLink>
        </div>
        <p className="mt-10 inline-flex items-center gap-2 text-sm text-ivory/75">
          <Phone className="size-4 text-gold" aria-hidden="true" />
          <a href={links.tel} data-track="call" className="hover:text-ivory">
            {site.phone.display}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
