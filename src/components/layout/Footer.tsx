import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/data/navigation";
import { fullAddress, links, site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark jaali relative overflow-hidden bg-navy-deep pb-28 text-ivory lg:pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 size-[34rem] bg-[url('/images/brand/monogram-light.png')] bg-contain bg-no-repeat opacity-[0.04]"
      />
      <div className="container-luxe relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="lg:col-span-4">
          <Link href="/" aria-label={`${site.fullName} — home`} className="inline-block">
            <Image src="/images/brand/logo-alaukik-light.png" alt="" width={461} height={316} sizes="160px" className="h-auto w-36" />
          </Link>
          <p className="mt-8 max-w-sm text-[0.95rem] leading-7 text-ivory/75">
            A hotel on Bayaja Bai Kote Road, Shirdi. The road is named after Bayajabai Kote, who fed Sai Baba in his
            early days here.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-ivory/70">A unit of {site.operator}</p>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
            <h2 className="font-caps text-[0.72rem] uppercase tracking-[0.22em] text-gold-soft">{group.title}</h2>
            <ul className="mt-6 space-y-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-draw pb-0.5 text-[0.95rem] text-ivory/80 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-4">
          <h2 className="font-caps text-[0.72rem] uppercase tracking-[0.22em] text-gold-soft">Contact</h2>
          <address className="mt-6 space-y-4 not-italic text-[0.95rem] text-ivory/80">
            <p className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {site.fullName}
                <br />
                {fullAddress}
              </span>
            </p>
            <p>
              <a href={links.tel} data-track="call" className="flex items-center gap-3 hover:text-ivory">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="flex items-center gap-3 hover:text-ivory">
                <MessageCircle className="size-4 shrink-0 text-gold" aria-hidden="true" />
                WhatsApp us
              </a>
            </p>
            <p>
              <a href={links.mailto} data-track="email" className="flex items-center gap-3 hover:text-ivory">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {site.email}
              </a>
            </p>
            <p>
              <a
                href={links.directions}
                target="_blank"
                rel="noopener noreferrer"
                data-track="directions"
                className="inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-ivory hover:border-gold"
              >
                Get directions <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </p>
          </address>
          {site.social.length > 0 && (
            <ul className="mt-8 flex gap-5">
              {site.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-sm text-ivory/80 hover:text-ivory">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-ivory/10">
        <div className="container-luxe flex flex-col gap-3 py-8 text-xs text-ivory/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}, a unit of {site.operator}. All rights reserved.
          </p>
          <p className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/faqs" className="hover:text-ivory">
              FAQs
            </Link>
            <Link href="/contact" className="hover:text-ivory">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
