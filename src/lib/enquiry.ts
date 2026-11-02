/**
 * Enquiry delivery.
 *
 * The site is a static export, so the form posts directly to an external form
 * service. Configure in .env.local / your host's environment variables:
 *
 *   NEXT_PUBLIC_ENQUIRY_ENDPOINT    e.g. https://api.web3forms.com/submit
 *                                   or   https://formspree.io/f/xxxxxxx
 *   NEXT_PUBLIC_ENQUIRY_ACCESS_KEY  Web3Forms access key (a public, form-scoped
 *                                   key designed for browser use; it only lets
 *                                   people send a message to your inbox).
 *
 * The recipient inbox is set in the form provider's dashboard, never in the
 * code, so no email credentials or secret API keys ever reach the browser.
 *
 * If no endpoint is configured, the form falls back to opening WhatsApp with
 * the enquiry pre-written (the guest presses Send). It never shows a fake
 * "sent" message.
 */
import { formatDate } from "./utils";
import type { EnquiryData } from "./validation";
import { links, site } from "@/data/site";

export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim() || undefined;
const ACCESS_KEY = process.env.NEXT_PUBLIC_ENQUIRY_ACCESS_KEY?.trim() || undefined;

export const enquiryMode: "form" | "whatsapp" = ENQUIRY_ENDPOINT ? "form" : "whatsapp";

export function enquirySummary(d: EnquiryData, roomName?: string): string {
  return [
    `Room enquiry — ${site.name}`,
    `Name: ${d.name}`,
    `Mobile: ${d.phone}`,
    `Email: ${d.email}`,
    `Check-in: ${formatDate(d.checkIn)}`,
    `Check-out: ${formatDate(d.checkOut)}`,
    `Guests: ${d.adults} adult(s)${d.children ? `, ${d.children} child(ren)` : ""}`,
    `Rooms: ${d.rooms}`,
    roomName ? `Room type: ${roomName}` : null,
    d.message ? `Requirements: ${d.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendEnquiry(d: EnquiryData, roomName?: string): Promise<void> {
  if (!ENQUIRY_ENDPOINT) throw new Error("No enquiry endpoint configured");

  const payload = {
    ...(ACCESS_KEY && { access_key: ACCESS_KEY }),
    subject: `Room enquiry: ${d.name}, ${formatDate(d.checkIn)} – ${formatDate(d.checkOut)}`,
    from_name: `${site.name} website`,
    name: d.name,
    phone: d.phone,
    email: d.email,
    replyto: d.email,
    check_in: d.checkIn,
    check_out: d.checkOut,
    adults: d.adults,
    children: d.children,
    rooms: d.rooms,
    room_type: roomName ?? "Not specified",
    message: d.message ?? "",
    summary: enquirySummary(d, roomName),
    botcheck: "",
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const body = (await res.json().catch(() => ({}))) as { success?: boolean; ok?: boolean };
    // Web3Forms returns { success }, Formspree returns { ok }; both use HTTP status too.
    if (!res.ok || body.success === false || body.ok === false) {
      throw new Error(`Enquiry service responded with ${res.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

export const whatsappEnquiryLink = (d: EnquiryData, roomName?: string) =>
  links.whatsapp(`Namaste! ${enquirySummary(d, roomName)}`);
