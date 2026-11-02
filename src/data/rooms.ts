import { images, type SiteImage } from "./images";

/**
 * Room catalogue.
 *
 * A room is shown on the website (cards, /rooms/[slug] page, sitemap and
 * HotelRoom structured data) ONLY when `verified: true`.
 *
 * The two entries below are DRAFTS copied from the previous website's
 * accommodation page. They were written before the property upgrade by
 * Alaukik Hotels LLP and contain inconsistencies (the old page also mentions
 * "Deluxe Double / Triple / Family" rooms), so they stay hidden until hotel
 * management confirms every field.
 *
 * TO PUBLISH A ROOM: correct the details, add a real photo of that room type
 * to `image`, then set `verified: true`.
 */

export type Room = {
  slug: string;
  name: string;
  verified: boolean;
  shortDescription: string;
  description: string[];
  /** e.g. "2 adults" */
  capacity: string | null;
  maxOccupancy: number | null;
  bed: string | null;
  sizeSqFt: number | null;
  amenities: string[];
  /** Must be a real photo of this room type. */
  image: SiteImage | null;
  notes?: string;
};

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    verified: true,
    shortDescription:
      "A 250 sq. ft. room with a king-size bed, designed for two guests.",
    description: [
      "A 250 sq. ft. Deluxe Room with a king-size bed for a comfortable stay in Shirdi.",
      "An extra bed for one additional guest can be arranged on request (chargeable).",
    ],
    capacity: "2 guests",
    maxOccupancy: 3,
    bed: "King-size bed",
    sizeSqFt: 250,
    amenities: [
      "Air conditioning",
      "Flat-screen TV",
      "Attached bathroom",
      "Safe deposit locker",
      "Tea & coffee maker",
      "Complimentary drinking water (as per occupancy)",
    ],
    image: images.roomWideView,
    notes: "Published 2 Nov 2026 with details from old website. TODO(hotel): confirm size, bed, amenities and extra-bed policy.",
  },
  {
    slug: "sai-shree-suite",
    name: "Sai Shree Suite",
    verified: true,
    shortDescription:
      "A 500 sq. ft. suite with a king-size bed, a separate living room and two bathrooms — suited to families.",
    description: [
      "A 500 sq. ft. suite with one king-size bed and a separate living room, suited to families and small groups.",
      "Two bathrooms. An extra bed for one additional guest can be arranged on request (chargeable).",
    ],
    capacity: "Family",
    maxOccupancy: null,
    bed: "King-size bed",
    sizeSqFt: 500,
    amenities: [
      "Separate living room",
      "Two bathrooms",
      "Air conditioning",
      "Flat-screen TV",
      "Safe deposit locker",
      "Tea & coffee maker",
      "Drinking water (as per occupancy)",
    ],
    // TEMPORARY: general room photo until a real suite photo arrives.
    image: images.roomDeskSeating,
    notes: "Published 2 Nov 2026 with details from old website. TODO(hotel): send a suite photo; confirm occupancy, layout and amenities.",
  },
];

export const publishedRooms = rooms.filter((room) => room.verified);
export const getRoom = (slug: string) => publishedRooms.find((room) => room.slug === slug);
