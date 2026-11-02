/**
 * Analytics helpers (Google Analytics 4).
 *
 * GA4 loads only when NEXT_PUBLIC_GA_ID is set AND the visitor accepts
 * analytics cookies (see components/common/Analytics.tsx).
 *
 * Tracked events:
 *   generate_lead      – enquiry form sent successfully
 *   click_call         – any tel: link
 *   click_whatsapp     – any WhatsApp link
 *   click_email        – any mailto: link
 *   click_enquire      – "Enquire" CTAs (data-track="enquire")
 *   click_room_enquiry – enquiry CTA on a room card / room page
 *   click_directions   – Google Maps directions links
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || undefined;
export const CONSENT_KEY = "ssh-analytics-consent";

type Gtag = (command: "event" | "config" | "js" | "consent", ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
