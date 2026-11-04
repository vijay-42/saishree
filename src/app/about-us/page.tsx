import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { FactList } from "@/components/common/FactList";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SiteImage } from "@/components/common/SiteImage";
import { images } from "@/data/images";
import { fullAddress, links, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About Sai Shree Hotel | Hotel in Shirdi",
  description:
    "About Sai Shree Hotel, a hotel on Bayaja Bai Kote Road in Shirdi, operated by Alaukik Hotels LLP and inspired by the legacy of Bayajabai Kote.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Sai Shree Hotel, Shirdi"
        crumbs={[{ name: "About Us", path: "/about-us" }]}
        intro={
          <p>
            Sai Shree Hotel is a hotel in Shirdi, Maharashtra, on Bayaja Bai Kote Road. It is a unit of{" "}
            {site.operator} and takes its spirit of hospitality from Bayajabai Kote — the devotee who fed Sai Baba in
            his earliest days in Shirdi.
          </p>
        }
      />

      <section className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="prose-luxe lg:col-span-7">
            <h2 className="!mt-0">Who we are</h2>
            <p>
              Sai Shree Hotel welcomes pilgrims, families and travellers visiting Shirdi for darshan of Shri Sai Baba.
              Our name, our address and our approach to hospitality all lead back to one story: that of Bayajabai
              Kote, who walked into the woods each day with a basket of food to feed a young fakir that few people
              then knew.
            </p>
            <p>
              We believe a hotel in Shirdi should be more than a place to sleep between aartis. It should feel like
              being received into a home — with patience, sincerity and attention to what each guest needs.{" "}
              <Link href="/our-heritage">Read our heritage story</Link>.
            </p>

            <h2>A new chapter under Alaukik Hotels LLP</h2>
            <p>
              Sai Shree Hotel is operated by {site.operator}, which has taken over operational management of the
              property and is carrying out upgrades to its rooms and facilities. As this work progresses, we are
              refreshing our room information and photography — please{" "}
              <Link href="/contact">contact us</Link> for the latest details on rooms and tariffs.
            </p>

            <h2>How booking works</h2>
            <p>
              You can <a href={links.booking} target="_blank" rel="noopener noreferrer">book online</a> to check live
              availability and confirm your room instantly. Prefer to talk first? Tell us your dates and the number of
              guests by phone, WhatsApp, email or our <Link href="/contact#enquiry">enquiry form</Link>, and our team
              will confirm availability and tariff with you directly — and you can ask us anything before you travel.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-5">
            <Reveal>
              <figure>
                <SiteImage image={images.roomMaroonLinen} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/5] object-cover" objectPosition="62% 50%" />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{images.roomMaroonLinen.caption}</figcaption>
              </figure>
            </Reveal>
            <FactList
              facts={[
                { label: "Hotel", value: site.name },
                { label: "Location", value: "Shirdi, Ahilyanagar district, Maharashtra" },
                { label: "Address", value: fullAddress },
                { label: "Operated by", value: site.operator },
                { label: "Bookings", value: "Online booking, or by phone, WhatsApp, email or enquiry form" },
                { label: "Phone", value: <a href={links.tel} className="underline decoration-gold underline-offset-4">{site.phone.display}</a> },
                { label: "Email", value: <a href={links.mailto} className="underline decoration-gold underline-offset-4">{site.email}</a> },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-line pt-12 lg:pt-16">
        <div className="container-luxe grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            { title: "Our Heritage", text: "The story of Bayajabai Kote and Sai Baba.", href: "/our-heritage" },
            { title: "Rooms", text: "Find the right room for your stay.", href: "/rooms" },
            { title: "Location", text: "Where we are and how to reach us.", href: "/location" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group bg-ivory p-8 transition-colors hover:bg-surface lg:p-10">
              <h2 className="display-md text-navy">{c.title}</h2>
              <p className="mt-3 text-sm text-muted">{c.text}</p>
              <ArrowRight className="mt-6 size-5 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
