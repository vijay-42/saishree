import { images, type SiteImage } from "./images";

/**
 * Room catalogue.
 *
 * A room is shown on the website (cards, /rooms/[slug] page, sitemap and
 * HotelRoom structured data) ONLY when `verified: true`.
 *
 * The hotel has three room types (confirmed by the hotel, 2 Nov 2026):
 * Deluxe Double, Deluxe Triple and Sai Shree Suite. Some details still come
 * from the old website — see each room's `notes`.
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
    slug: "deluxe-double",
    name: "Deluxe Double",
    verified: true,
    shortDescription:
      "A 250 sq. ft. room with a king-size bed, designed for two guests.",
    description: [
      "A 250 sq. ft. Deluxe Double room with a king-size bed for a comfortable stay in Shirdi.",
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
    slug: "deluxe-triple",
    name: "Deluxe Triple",
    verified: true,
    shortDescription:
      "A deluxe room with a double bed and a single bed for three guests — suited to small families or friends travelling together.",
    description: [
      "A Deluxe Triple room with a double bed and a separate single bed, suited to small families or friends visiting Shirdi together.",
      "The room has a long work desk with TV, an in-room tea and coffee tray, and two armchairs by the window.",
    ],
    capacity: "3 guests",
    maxOccupancy: 3,
    bed: "Double bed + single bed",
    sizeSqFt: null,
    amenities: [
      "Air conditioning",
      "Flat-screen TV",
      "Attached bathroom",
      "Work desk",
      "Tea & coffee maker",
      "Complimentary drinking water (as per occupancy)",
      "Seating area with armchairs",
    ],
    image: images.tripleBeds,
    notes: "Photos added 2 Nov 2026. TODO(hotel): confirm room size and safe-locker availability.",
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
