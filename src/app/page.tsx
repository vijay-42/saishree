import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/common/Accordion";
import { ButtonLink } from "@/components/common/Button";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FacilityBand } from "@/components/facilities/FacilityBand";
import { Filmstrip } from "@/components/gallery/Filmstrip";
import { HeritageIntro } from "@/components/heritage/HeritageIntro";
import { GuestReviews } from "@/components/home/GuestReviews";
import { Hero } from "@/components/home/Hero";
import { LocationSection } from "@/components/home/LocationSection";
import { ShirdiNearby } from "@/components/home/ShirdiNearby";
import { Welcome } from "@/components/home/Welcome";
import { RoomsShowcase } from "@/components/rooms/RoomsShowcase";
import { publishedFacilities } from "@/data/facilities";
import { homeFaqs, toQA } from "@/data/faqs";
import { GALLERY_MIN_PHOTOS_FOR_HOME, galleryImages } from "@/data/gallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Sai Shree Hotel Shirdi | Rooms for Sai Baba Darshan",
  description:
    "Sai Shree Hotel is a heritage-inspired hotel on Bayaja Bai Kote Road, Shirdi. Enquire about rooms for your Sai Baba darshan by phone, WhatsApp or online.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />

      <section aria-labelledby="rooms-title" className="section pt-0">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              id="rooms-title"
              title="Our rooms"
              intro="For pilgrims, couples and families. Every booking is arranged personally by our team."
            />
            <ButtonLink href="/rooms" variant="text" icon={<ArrowRight className="size-4" />} className="shrink-0">
              All rooms
            </ButtonLink>
          </div>
          <div className="mt-12">
            <RoomsShowcase />
          </div>
        </div>
      </section>

      {galleryImages.length >= GALLERY_MIN_PHOTOS_FOR_HOME && <Filmstrip photos={galleryImages} />}

      <HeritageIntro />
      <ShirdiNearby />

      <LocationSection />
      {/* Dark band: placed between light sections so dark sections never sit back to back */}
      {publishedFacilities.length > 0 && <FacilityBand items={publishedFacilities} />}
      <GuestReviews />

      <section aria-labelledby="faq-title" className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" title="Before you travel" size="md" />
            <ButtonLink href="/faqs" variant="text" className="mt-8" icon={<ArrowRight className="size-4" />}>
              All questions
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={toQA(homeFaqs)} />
          </div>
        </div>
      </section>

      <EnquiryCta />
      {faqSchema(homeFaqs) && <JsonLd data={faqSchema(homeFaqs)!} />}
    </>
  );
}
