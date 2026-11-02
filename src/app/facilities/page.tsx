import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { FacilityGrid } from "@/components/facilities/FacilityGrid";
import { publishedFacilities } from "@/data/facilities";
import { links } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

const hasFacilities = publishedFacilities.length > 0;

export const metadata = buildMetadata({
  title: "Hotel Facilities | Sai Shree Hotel Shirdi",
  description:
    "Facilities and in-room comforts at Sai Shree Hotel, Shirdi. Ask our team about anything you need for your stay.",
  path: "/facilities",
  // Kept out of search results until verified facilities are published.
  noindex: !hasFacilities,
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Facilities at Sai Shree Hotel"
        crumbs={[{ name: "Facilities", path: "/facilities" }]}
        intro={
          hasFacilities ? (
            <p>The facilities and in-room comforts available to guests at Sai Shree Hotel, Shirdi.</p>
          ) : (
            <p>
              Sai Shree Hotel is being upgraded under Alaukik Hotels LLP, and we are confirming our updated list of
              facilities. If something matters for your stay, simply ask — we’re happy to help.
            </p>
          )
        }
      />

      <section className="section">
        <div className="container-luxe">
          {hasFacilities ? (
            <FacilityGrid items={publishedFacilities} />
          ) : (
            <div className="grid gap-10 border border-line bg-surface p-8 md:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="display-md text-navy">Ask us about facilities</h2>
                <p className="mt-5 max-w-xl leading-7 text-muted">
                  Guests often ask about parking, Wi-Fi, accessibility, early check-in, extra beds and meals. Call or
                  WhatsApp us and we’ll confirm what’s available for your dates.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:justify-center">
                <ButtonLink href={links.tel} icon={<Phone className="size-4" />}>Call Us</ButtonLink>
                <ButtonLink href={links.whatsapp("Namaste, I have a question about facilities at Sai Shree Hotel.")} variant="outline" icon={<MessageCircle className="size-4" />}>
                  WhatsApp Us
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
