"use client";

import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_KEY, GA_ID, trackEvent } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener("ssh-consent", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("ssh-consent", cb);
  };
};
const readConsent = (): Consent => {
  try {
    return (localStorage.getItem(CONSENT_KEY) as Consent) ?? null;
  } catch {
    return null;
  }
};

/** Maps clicked links/buttons to analytics events. */
function eventFor(el: HTMLElement): [string, Record<string, string | undefined>] | null {
  const href = el.getAttribute("href") ?? "";
  const label = el.dataset.track;
  const text = el.textContent?.trim().slice(0, 60);
  if (href.startsWith("tel:")) return ["click_call", { link_text: text }];
  if (href.includes("wa.me")) return ["click_whatsapp", { link_text: text }];
  if (href.startsWith("mailto:")) return ["click_email", { link_text: text }];
  if (label === "directions") return ["click_directions", { link_text: text }];
  if (label?.startsWith("room-enquiry")) return ["click_room_enquiry", { room: label.split(":")[1] }];
  if (label === "enquire") return ["click_enquire", { link_text: text, page: location.pathname }];
  return null;
}

/**
 * GA4 with opt-in consent. Renders nothing unless NEXT_PUBLIC_GA_ID is set.
 * Also installs one delegated click listener that tracks call / WhatsApp /
 * email / enquiry / directions clicks across the whole site.
 */
export function Analytics() {
  const consent = useSyncExternalStore(subscribe, readConsent, () => "denied" as Consent);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button");
      if (!el) return;
      const evt = eventFor(el);
      if (evt) trackEvent(evt[0], evt[1]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  const decide = (value: "granted" | "denied") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* storage blocked: treat as session-only choice */
    }
    setDismissed(true);
    window.dispatchEvent(new Event("ssh-consent"));
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent === null && !dismissed && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-20 z-40 border border-line bg-surface p-5 shadow-[0_10px_40px_-12px_rgb(11_27_51/0.35)] sm:left-auto sm:right-6 sm:max-w-sm lg:bottom-6"
        >
          <p className="text-sm leading-6 text-ink">
            We use analytics cookies to understand how visitors use this website. You can accept or decline.{" "}
            <a href="/privacy-policy" className="underline decoration-gold underline-offset-4">
              Privacy policy
            </a>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => decide("granted")} className="min-h-11 flex-1 rounded-full bg-navy px-4 text-xs font-caps uppercase tracking-[0.16em] text-ivory hover:bg-navy-deep">
              Accept
            </button>
            <button type="button" onClick={() => decide("denied")} className="min-h-11 flex-1 rounded-full border border-navy/40 px-4 text-xs font-caps uppercase tracking-[0.16em] text-navy hover:border-navy">
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
