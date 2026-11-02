import Link from "next/link";
import { Accordion } from "@/components/common/Accordion";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs, toQA } from "@/data/faqs";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Sai Shree Hotel FAQs | Shirdi Stay",
  description:
    "Answers to common questions about Sai Shree Hotel, Shirdi: location, how to enquire about rooms, contact details, heritage and nearby sacred sites.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions guests ask us"
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
        intro={
          <p>
            Planning a stay at Sai Shree Hotel in Shirdi? Here are answers to the questions guests ask most. Can’t find
            yours? <Link href="/contact" className="text-navy underline decoration-gold underline-offset-4">Contact us</Link>.
          </p>
        }
      />
      <section aria-label="Questions and answers" className="section">
        <div className="container-luxe max-w-4xl">
          <Accordion items={toQA(faqs)} headingLevel={2} />
        </div>
      </section>
      <EnquiryCta />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
