import Link from "next/link";
import { Accordion } from "@/components/common/Accordion";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RoomsShowcase } from "@/components/rooms/RoomsShowcase";
import { faqs, toQA } from "@/data/faqs";
import { images } from "@/data/images";
import { links, site } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { publishedRooms } from "@/data/rooms";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, roomListSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Rooms & Accommodation in Shirdi | Sai Shree Hotel",
  description:
    "Rooms at Sai Shree Hotel, Shirdi, for pilgrims, couples and families. Share your dates by phone, WhatsApp or online and we’ll confirm availability and tariff.",
  path: "/rooms",
  image: images.roomWideView,
});

const steps = [
  { title: "Share your plans", text: "Tell us your check-in and check-out dates, number of guests and rooms, and anything you need." },
  { title: "We confirm options", text: "Our team replies with available rooms and the tariff for your dates." },
  { title: "Your room is reserved", text: "Once you confirm, we reserve your room and share arrival details." },
];

const roomFaqs = faqs.filter((f) =>
  ["What room options are available?", "How can I enquire about a room?", "Can I book a room online?", "What are the check-in and check-out timings?"].includes(f.question),
);

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rooms & Accommodation"
        title="Rooms in Shirdi, booked personally"
        crumbs={[{ name: "Rooms", path: "/rooms" }]}
        intro={
          <p>
            Sai Shree Hotel offers rooms for pilgrims, couples and families visiting Shirdi. Book online, or
            enquire: tell us your dates and guests, and our team will confirm availability and tariff.
          </p>
        }
      />

      <section aria-label="Our rooms" className="section">
        <div className="container-luxe">
          <RoomsShowcase />
        </div>
      </section>

      <section aria-labelledby="how-to-book" className="section border-t border-line bg-sand">
        <div className="container-luxe">
          <SectionHeading id="how-to-book" title="How do I book a room at Sai Shree Hotel?" />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-gold pt-8">
                <span className="font-serif text-4xl italic text-gold" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-navy">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl text-[0.98rem] leading-7 text-ink/85">
            <a href={links.booking} target="_blank" rel="noopener noreferrer" className="text-navy underline decoration-gold underline-offset-4">Book online</a>{" "}
            for instant confirmation, or call or WhatsApp <a href={`tel:${site.phone.e164}`} className="text-navy underline decoration-gold underline-offset-4">{site.phone.display}</a>,
            email <a href={`mailto:${site.email}`} className="text-navy underline decoration-gold underline-offset-4">{site.email}</a>, or use our{" "}
            <Link href="/contact#enquiry" className="text-navy underline decoration-gold underline-offset-4">enquiry form</Link>.
            Travelling as a large family or group? Let us know the number of rooms you need.
          </p>
        </div>
      </section>

      <section aria-labelledby="room-faqs" className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="room-faqs" title="Room questions" size="md" />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={toQA(roomFaqs)} />
          </div>
        </div>
      </section>

      <EnquiryCta />
      {roomListSchema(publishedRooms) && <JsonLd data={roomListSchema(publishedRooms)!} />}
      {faqSchema(roomFaqs) && <JsonLd data={faqSchema(roomFaqs)!} />}
    </>
  );
}
