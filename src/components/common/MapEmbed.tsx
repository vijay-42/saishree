"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { links, site } from "@/data/site";

/**
 * Click-to-load Google Map. The iframe (and Google's cookies/scripts) only
 * loads after the visitor asks for it — better performance and privacy.
 */
export function MapEmbed({ className }: { className?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-sand ${className ?? ""}`}>
      {show ? (
        <iframe
          src={links.mapEmbed}
          title={`Map showing the location of ${site.name}, Shirdi`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 text-center">
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-navy)_1px,transparent_1px),linear-gradient(90deg,var(--color-navy)_1px,transparent_1px)] [background-size:44px_44px]" />
          <span className="relative inline-flex">
            <span aria-hidden="true" className="ping-soft absolute inset-0 rounded-full bg-gold/40" />
            <MapPin className="relative size-8 text-gold" strokeWidth={1.25} aria-hidden="true" />
          </span>
          <p className="relative max-w-xs font-serif text-2xl text-navy">{site.address.streetAddress.split(",")[0]}, Shirdi</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="relative min-h-11 rounded-full border border-navy/40 px-6 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-navy hover:border-navy hover:bg-navy hover:text-ivory"
          >
            Show map
          </button>
          <p className="relative text-xs text-muted">Loads Google Maps</p>
        </div>
      )}
    </div>
  );
}
