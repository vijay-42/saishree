/**
 * Central business information for Sai Shree Hotel.
 *
 * Everything shown on the website (header, footer, contact page, JSON-LD,
 * llms.txt) reads from here. Update a value once and it changes everywhere.
 *
 * Sources: verified against the previous website (saishreehotel.com, Oct 2026).
 * Values set to `null` are UNKNOWN. They are hidden on the site until filled in.
 * Do not fill them with guesses.
 */

const env = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

/** Digits only, international format without "+" (e.g. 917798110110). */
const whatsappNumber = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "917798110110";

export const site = {
  name: "Sai Shree Hotel",
  /** Full property name, shown in the logo and footer address. */
  fullName: "Sai Shree Hotel by Alaukik",
  shortName: "Sai Shree",
  /** Operating entity, as shown on the previous website ("Unit of Alaukik Hotels LLP"). */
  operator: "Alaukik Hotels LLP",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://saishreehotel.com").replace(/\/$/, ""),
  locale: "en_IN",

  tagline: "Heritage hospitality in Shirdi",
  description:
    "Sai Shree Hotel is a hotel on Bayaja Bai Kote Road in Shirdi, Maharashtra, inspired by the legacy of Bayajabai Kote, the devotee who fed Sai Baba in his early years in Shirdi. Rooms can be booked online, or by enquiry through phone, WhatsApp, email or the website form.",

  phone: {
    display: "+91 77 98 110 110",
    e164: "+917798110110",
  },
  whatsapp: {
    number: whatsappNumber,
    defaultMessage: "Namaste, I would like to enquire about a room at Sai Shree Hotel, Shirdi.",
  },
  email: "info@saishreehotel.com",

  address: {
    streetAddress: "Bayaja Bai Kote Road, New Pimpalwadi Road",
    locality: "Shirdi",
    region: "Maharashtra",
    postalCode: "423109",
    country: "IN",
    countryName: "India",
  },

  /** TODO(hotel): add exact coordinates from the Google Business Profile pin. */
  geo: null as { latitude: number; longitude: number } | null,

  /** TODO(hotel): add the Google Business Profile / Maps listing URL once verified. */
  googleBusinessProfileUrl: null as string | null,

  /** TODO(hotel): add verified social profile URLs (Instagram, Facebook, YouTube…). */
  social: [] as { label: string; url: string }[],

  /** TODO(hotel): confirm current check-in and check-out times (e.g. "12:00"). */
  checkInTime: null as string | null,
  checkOutTime: null as string | null,
} as const;

export const fullAddress = `${site.address.streetAddress}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}, ${site.address.countryName}`;

const mapsQuery = encodeURIComponent(`${site.name}, ${site.address.streetAddress}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`);

export const links = {
  tel: `tel:${site.phone.e164}`,
  mailto: `mailto:${site.email}`,
  whatsapp: (message: string = site.whatsapp.defaultMessage) =>
    `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`,
  directions: site.geo
    ? `https://www.google.com/maps/dir/?api=1&destination=${site.geo.latitude},${site.geo.longitude}`
    : `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  /** SwiftBook online reservation engine (live availability and instant booking). */
  booking:
    env(process.env.NEXT_PUBLIC_BOOKING_URL) ??
    "https://www.swiftbook.io/inst/#home?propertyId=623NTgYgh7Impl8gjZtwyskF20HzxvRisGdR54NzM=&JDRN=Y",
  mapSearch: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  /** Keyless Google Maps embed. Loaded only after the visitor clicks "Show map". */
  mapEmbed: site.geo
    ? `https://www.google.com/maps?q=${site.geo.latitude},${site.geo.longitude}&z=16&output=embed`
    : `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
};

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
