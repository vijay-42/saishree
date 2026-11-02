import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/common/CopyButton";
import type { ReactNode } from "react";
import { PageHero } from "@/components/common/PageHero";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { fullAddress, links, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact Sai Shree Hotel | Shirdi",
  description: `Contact Sai Shree Hotel, Shirdi. Call or WhatsApp ${site.phone.display}, email ${site.email}, or send a room enquiry online.`,
  path: "/contact",
});

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 border-b border-line py-6">
      <span className="mt-1 text-gold" aria-hidden="true">{icon}</span>
      <div>
        <p className="text-[0.72rem] font-caps uppercase tracking-[0.2em] text-muted">{label}</p>
        <div className="mt-2 text-[1.05rem] text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Enquiry"
        title="Contact Sai Shree Hotel"
        crumbs={[{ name: "Contact", path: "/contact" }]}
        intro={
          <p>
            To book a room at Sai Shree Hotel, call or WhatsApp {site.phone.display}, email {site.email}, or send the
            enquiry form below. Our team will confirm availability and tariff for your dates.
          </p>
        }
      />

      <section className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-md text-navy">Contact details</h2>
            <div className="mt-6 border-t border-line">
              <ContactRow icon={<Phone className="size-5" />} label="Phone">
                <a href={links.tel} className="hover:text-navy">{site.phone.display}</a>
              </ContactRow>
              <ContactRow icon={<MessageCircle className="size-5" />} label="WhatsApp">
                <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="hover:text-navy">
                  Message us on WhatsApp
                </a>
              </ContactRow>
              <ContactRow icon={<Mail className="size-5" />} label="Email">
                <a href={links.mailto} className="break-all hover:text-navy">{site.email}</a>
              </ContactRow>
              <ContactRow icon={<MapPin className="size-5" />} label="Address">
                <address className="not-italic leading-7">
                  {site.name}
                  <br />
                  {fullAddress}
                </address>
                <a
                  href={links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="directions"
                  className="mt-3 inline-flex items-center gap-2 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-navy underline decoration-gold underline-offset-[0.6em]"
                >
                  Get directions <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <CopyButton text={`${site.name}, ${fullAddress}`} className="mt-1 flex" />
              </ContactRow>
            </div>
            <p className="mt-6 text-sm text-muted">A unit of {site.operator}.</p>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-8">
            <h2 className="display-md text-navy">Room enquiry</h2>
            <p className="mt-3 text-muted">All fields are required unless marked optional.</p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
