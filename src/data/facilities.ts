/**
 * Hotel facilities.
 *
 * Only entries with `verified: true` are displayed (and used in structured
 * data as amenityFeature). The drafts below are the in-room features listed on
 * the previous website. They stay hidden until hotel management confirms them
 * after the property upgrade.
 *
 * `icon` must be a key of the icon map in src/components/facilities/FacilityIcon.tsx.
 */

export type FacilityIcon =
  | "snowflake"
  | "tv"
  | "bath"
  | "lock"
  | "coffee"
  | "droplet"
  | "wifi"
  | "car"
  | "utensils"
  | "bell"
  | "clock"
  | "sparkles";

export type Facility = {
  name: string;
  description: string;
  icon: FacilityIcon;
  verified: boolean;
};

export const facilities: Facility[] = [
  { name: "Air-conditioned rooms", description: "Air conditioning in guest rooms.", icon: "snowflake", verified: false },
  { name: "Flat-screen TV", description: "Television in guest rooms.", icon: "tv", verified: false },
  { name: "Attached bathrooms", description: "Private bathroom with essential amenities.", icon: "bath", verified: false },
  { name: "Safe deposit locker", description: "In-room locker for valuables.", icon: "lock", verified: false },
  { name: "Tea & coffee maker", description: "In-room tea and coffee making facilities.", icon: "coffee", verified: false },
  { name: "Drinking water", description: "Complimentary drinking water, as per occupancy.", icon: "droplet", verified: false },
  // TODO(hotel): add confirmed facilities, e.g. Wi-Fi, parking, restaurant,
  // room service, 24-hour reception, lift, power backup — only if they exist.
];

export const publishedFacilities = facilities.filter((f) => f.verified);
