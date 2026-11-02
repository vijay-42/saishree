import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Sai Shree Hotel Shirdi" },
  robots: { index: false, follow: true },
};

const helpful = [
  { label: "Rooms", href: "/rooms" },
  { label: "Our Heritage", href: "/our-heritage" },
  { label: "Location", href: "/location" },
  { label: "Shirdi Travel Guide", href: "/shirdi-travel-guide" },
  { label: "FAQs", href: "/faqs" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 size-[28rem] bg-[url('/images/brand/monogram.png')] bg-contain bg-no-repeat opacity-[0.05]" />
      <div className="container-luxe relative max-w-3xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-6 text-navy">This page has moved on.</h1>
        <p className="lead mt-8">
          The page you were looking for doesn’t exist or has a new address. Let us help you find your way.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/">Return Home</ButtonLink>
          <ButtonLink href="/contact#enquiry" variant="outline" track="enquire">
            Enquire Now
          </ButtonLink>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8 text-sm">
          {helpful.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-navy underline decoration-gold underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
