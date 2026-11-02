/**
 * JSON-LD builders (schema.org).
 *
 * Only verified facts are emitted. Unknown values in src/data/site.ts are
 * `null` and are skipped. No ratings, reviews, prices or star ratings are
 * ever generated here.
 */
import { publishedFacilities } from "@/data/facilities";
import type { Faq } from "@/data/faqs";
import { images } from "@/data/images";
import { publishedRooms, type Room } from "@/data/rooms";
import { absoluteUrl, site } from "@/data/site";

type JsonLd = Record<string, unknown>;

const HOTEL_ID = `${site.url}/#hotel`;
const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.streetAddress,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

export function organizationSchema(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.operator,
    url: site.url,
    logo: absoluteUrl("/images/brand/logo.png"),
  };
}

export function hotelSchema(): JsonLd {
  const sameAs = [site.googleBusinessProfileUrl, ...site.social.map((s) => s.url)].filter(Boolean);
  return {
    "@type": "Hotel",
    "@id": HOTEL_ID,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    address: postalAddress,
    image: [images.roomWideView, images.roomMaroonLinen, images.roomOliveLinen, images.bathroomShower].map((i) => absoluteUrl(i.src)),
    logo: absoluteUrl("/images/brand/logo.png"),
    parentOrganization: { "@id": ORG_ID },
    ...(site.geo && {
      geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    }),
    ...(site.googleBusinessProfileUrl && { hasMap: site.googleBusinessProfileUrl }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(site.checkInTime && { checkinTime: site.checkInTime }),
    ...(site.checkOutTime && { checkoutTime: site.checkOutTime }),
    ...(publishedRooms.length > 0 && {
      containsPlace: publishedRooms.map((r) => ({ "@id": absoluteUrl(`/rooms/${r.slug}#room`) })),
    }),
    ...(publishedFacilities.length > 0 && {
      amenityFeature: publishedFacilities.map((f) => ({
        "@type": "LocationFeatureSpecification",
        name: f.name,
        value: true,
      })),
    }),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: site.phone.e164,
      email: site.email,
      areaServed: "IN",
      availableLanguage: ["en", "hi", "mr"],
    },
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: site.url,
    inLanguage: "en-IN",
    publisher: { "@id": HOTEL_ID },
  };
}

/** Site-wide graph rendered once in the root layout. */
export function siteGraph(): JsonLd {
  return { "@context": "https://schema.org", "@graph": [hotelSchema(), organizationSchema(), websiteSchema()] };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Only verified answers are included, so markup always matches confirmed facts. */
export function faqSchema(items: Faq[]): JsonLd | null {
  const verified = items.filter((f) => f.verified);
  if (verified.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: verified.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function hotelRoomSchema(room: Room): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    "@id": absoluteUrl(`/rooms/${room.slug}#room`),
    name: `${room.name} — ${site.name}`,
    description: room.description.join(" "),
    url: absoluteUrl(`/rooms/${room.slug}`),
    containedInPlace: { "@id": HOTEL_ID },
    ...(room.image && { image: absoluteUrl(room.image.src) }),
    ...(room.bed && { bed: { "@type": "BedDetails", typeOfBed: room.bed, numberOfBeds: 1 } }),
    ...(room.maxOccupancy && {
      occupancy: { "@type": "QuantitativeValue", maxValue: room.maxOccupancy },
    }),
    ...(room.sizeSqFt && {
      floorSize: { "@type": "QuantitativeValue", value: room.sizeSqFt, unitCode: "FTK" },
    }),
    ...(room.amenities.length > 0 && {
      amenityFeature: room.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
    }),
  };
}

/** List of room types for the Rooms page. */
export function roomListSchema(rooms: Room[]): JsonLd | null {
  if (rooms.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Rooms at ${site.name}, Shirdi`,
    itemListElement: rooms.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/rooms/${r.slug}`),
      name: r.name,
    })),
  };
}

export function articleSchema(input: { headline: string; description: string; path: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl(images.ogDefault.src),
    inLanguage: "en-IN",
    author: { "@id": HOTEL_ID },
    publisher: { "@id": HOTEL_ID },
  };
}
