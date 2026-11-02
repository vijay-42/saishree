import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/common/CopyButton";
import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { MapEmbed } from "@/components/common/MapEmbed";
import { PageHero } from "@/components/common/PageHero";
import { attractions } from "@/data/attractions";
import { fullAddress, links, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Hotel Location in Shirdi | Sai Shree Hotel",
  description:
    "Sai Shree Hotel is on Bayaja Bai Kote Road, New Pimpalwadi Road, Shirdi 423109. Get directions and plan visits to the Samadhi Mandir and Shirdi’s sacred sites.",
  path: "/location",
});

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location"
        title="Where to find us in Shirdi"
        crumbs={[{ name: "Location", path: "/location" }]}
      />

      <section className="section">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-navy">Where is Sai Shree Hotel?</h2>
            <p className="mt-5 text-[1.0625rem] leading-8 text-ink/85">
              Sai Shree Hotel is located on Bayaja Bai Kote Road (New Pimpalwadi Road) in Shirdi, in the Ahilyanagar
              district of Maharashtra, India. The road is named after Bayajabai Kote, the early devotee of Sai Baba whose
              story inspires the hotel.
            </p>
            <address className="mt-10 space-y-5 border-l border-gold pl-6 not-italic text-[1rem] leading-7">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-navy">{site.name}</strong>
                  <br />
                  {fullAddress}
                </span>
              </p>
              <p>
                <a href={links.tel} className="flex items-center gap-3 hover:text-navy">
                  <Phone className="size-4 text-gold" aria-hidden="true" /> {site.phone.display}
                </a>
              </p>
              <p>
                <a href={links.whatsapp("Namaste, could you share directions to Sai Shree Hotel?")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-navy">
                  <MessageCircle className="size-4 text-gold" aria-hidden="true" /> Ask for directions on WhatsApp
                </a>
              </p>
              <p>
                <a href={links.mailto} className="flex items-center gap-3 hover:text-navy">
                  <Mail className="size-4 text-gold" aria-hidden="true" /> {site.email}
                </a>
              </p>
            </address>
            <div className="mt-10 flex flex-col gap-4 xs:flex-row xs:flex-wrap xs:items-center">
              <ButtonLink href={links.directions} track="directions" icon={<ArrowUpRight className="size-4" />}>
                Get Directions on Google Maps
              </ButtonLink>
              <CopyButton text={`${site.name}, ${fullAddress}`} />
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </section>

      <section aria-labelledby="getting-here" className="section border-t border-line bg-sand">
        <div className="container-luxe">
          <p className="eyebrow">Getting Here</p>
          <h2 id="getting-here" className="display-lg mt-5 max-w-3xl text-navy">How do I reach Sai Shree Hotel?</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              { title: "By air", text: "Shirdi Airport serves the town with domestic flights. From the airport, continue to the hotel by taxi." },
              { title: "By train", text: "Sainagar Shirdi railway station is the town’s own station. Taxis and auto-rickshaws are available for the short onward journey." },
              { title: "By road", text: "Shirdi is connected by road to Mumbai, Pune, Nashik and other cities in Maharashtra, with regular buses and taxis." },
            ].map((m) => (
              <div key={m.title} className="border-t border-gold pt-7">
                <h3 className="font-serif text-2xl text-navy">{m.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-muted">{m.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-2xl text-[0.98rem] leading-7 text-ink/85">
            Arriving at an unusual hour or need help with transport? Call or WhatsApp us before you travel and we’ll
            guide you. For more on visiting Shirdi, read our{" "}
            <Link href="/shirdi-travel-guide" className="text-navy underline decoration-gold underline-offset-4">Shirdi travel guide</Link>.
          </p>
        </div>
      </section>

      <section aria-labelledby="nearby" className="section">
        <div className="container-luxe">
          <p className="eyebrow">Nearby</p>
          <h2 id="nearby" className="display-lg mt-5 max-w-3xl text-navy">What sacred sites are near the hotel?</h2>
          <p className="lead mt-6 max-w-2xl">
            Shirdi’s principal sacred sites are clustered around the Shri Saibaba Sansthan temple complex. Ask our team
            for the best route from the hotel.
          </p>
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {attractions.map((a) => (
              <li key={a.name} className="border-b border-line py-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl text-navy">{a.name}</h3>
                  {a.distanceFromHotel && <span className="text-sm text-muted">{a.distanceFromHotel}</span>}
                </div>
                <p className="mt-2 text-[0.95rem] leading-7 text-muted">{a.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
