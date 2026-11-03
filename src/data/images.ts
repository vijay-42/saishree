import dimensions from "./generated/image-dimensions.json";

/**
 * Image registry. Every photo used on the site is declared here once, with
 * honest alt text and a note on where it came from.
 *
 * ADDING A PHOTO
 * 1. Put the original (JPG/PNG, ideally 2400px+ wide) in public/images/<folder>/
 *    with a descriptive filename, e.g. hotel-exterior-entrance-evening.jpg
 * 2. Add an entry below. Run `npm run images` (dev/build also run it).
 * 3. To show it in the gallery, add it to `galleryImages` in src/data/gallery.ts.
 *
 * RULES: only real photographs of the property are marked `kind: "property"`.
 * Never use stock or AI-generated images to represent the hotel.
 */

export type ImageKind = "property" | "artwork" | "brand" | "place";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  kind: ImageKind;
  /** Internal note: source / credit / rights. Not rendered. */
  source: string;
};

type Dim = Record<string, { width: number; height: number }>;
const dims = dimensions as Dim;

function img(src: string, data: Omit<SiteImage, "src" | "width" | "height">): SiteImage {
  const d = dims[src];
  if (!d) throw new Error(`Image ${src} missing from image-dimensions.json. Run \`npm run images\`.`);
  return { src, ...d, ...data };
}

export const images = {
  // --- Guest rooms (original hotel photos supplied by the hotel, 31 Oct 2026) ---
  roomWideView: img("/images/rooms/guest-room-wide-view.jpg", {
    alt: "Spacious guest room at Sai Shree Hotel with a double bed, upholstered headboard, abstract artwork, marble-look floor and a writing desk",
    caption: "A guest room at Sai Shree Hotel",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomOliveLinen: img("/images/rooms/guest-room-double-bed-olive-linen.jpg", {
    alt: "Double bed with white linen and olive-gold runner and cushions, bedside tables, a telephone and two armchairs by the curtained window",
    caption: "Double bed and sitting area",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomMaroonLinen: img("/images/rooms/guest-room-double-bed-maroon-linen.jpg", {
    alt: "Guest room bed dressed in white linen with a maroon runner and cushions, beside armchairs and a glass table with a fruit plate",
    caption: "Rest after darshan",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomBedTvMirror: img("/images/rooms/guest-room-bed-tv-and-mirror.jpg", {
    alt: "Guest room with a double bed, wall-mounted TV above a wooden desk, a full-length mirror and a fruit plate on a glass table",
    caption: "Bed, TV and full-length mirror",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomBedWardrobe: img("/images/rooms/guest-room-bed-and-wardrobe.jpg", {
    alt: "View across a guest room bed towards the built-in wardrobe, curtained window, desk and wall-mounted TV",
    caption: "Room with built-in wardrobe",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomDeskSeating: img("/images/rooms/guest-room-desk-tv-and-seating.jpg", {
    alt: "Wooden writing desk with kettle and tea tray beneath a wall-mounted TV, two armchairs and a glass table by the window",
    caption: "Desk, tea tray and seating",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  roomWorkDesk: img("/images/rooms/guest-room-work-desk.jpg", {
    alt: "Long wall-mounted wooden desk with a chair, electric kettle and wall-mounted flat-screen TV in a guest room",
    caption: "Work desk and TV",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  bathroomShower: img("/images/rooms/bathroom-glass-shower.jpg", {
    alt: "Guest bathroom with a glass-screened rain shower, wall-hung toilet and vessel washbasin in stone-look tiles",
    caption: "Bathroom with glass-screened shower",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  bathroomVanity: img("/images/rooms/bathroom-vanity-and-toiletries.jpg", {
    alt: "Bathroom vanity counter with glasses, toiletries and towels in front of a large mirror",
    caption: "Vanity with toiletries",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 31 Oct 2026).",
  }),
  guestRoomPortrait: img("/images/rooms/guest-room-king-bed-portrait.jpg", {
    alt: "King-size bed in a Sai Shree Hotel guest room, with upholstered headboard, a writing desk, chair and tea and coffee tray",
    caption: "King-size bed with upholstered headboard",
    kind: "property",
    source: "Original hotel photo (OnePlus, Shirdi, 1 Aug 2026) from previous website; cropped to remove camera watermark. TODO(hotel): confirm this room still looks like this after the upgrade.",
  }),
  roomGreyHeadboardWardrobe: img("/images/rooms/guest-room-king-bed-grey-headboard-and-wardrobe.jpg", {
    alt: "King-size bed with a grey panelled headboard, yellow and teal cushions and a grey runner, beside a wooden wardrobe and dark curtains",
    caption: "King-size bed with grey headboard",
    kind: "property",
    source: "Hotel photo from the property's Agoda listing (pix8.agoda.net/hotelImages/487997/0/49573bfd8d21eb5d3d7bc035d5e3029e.jpg), fetched 2 Nov 2026. Same room style as guestRoomPortrait. TODO(hotel): confirm this room still looks like this after the upgrade.",
  }),
  // --- Deluxe Triple (original hotel photos supplied by the hotel, 2 Nov 2026) ---
  tripleBeds: img("/images/rooms/deluxe-triple-double-and-single-bed.jpg", {
    alt: "Deluxe Triple room at Sai Shree Hotel with a double bed and a single bed side by side, upholstered headboards, white linen with grey runners and abstract artwork",
    caption: "Deluxe Triple: double bed and single bed",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleBedsAngled: img("/images/rooms/deluxe-triple-beds-angled-view.jpg", {
    alt: "Angled view of the Deluxe Triple room showing a double bed and a single bed, a bedside table with telephone, and an armchair by the curtains",
    caption: "Deluxe Triple",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleWideView: img("/images/rooms/deluxe-triple-room-wide-view.jpg", {
    alt: "Wide view of the Deluxe Triple room with a double bed, a long wooden desk with tea tray, armchairs by the curtained window and a built-in wardrobe",
    caption: "Deluxe Triple: desk, seating and wardrobe",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleBedPortrait: img("/images/rooms/deluxe-triple-double-bed-portrait.jpg", {
    alt: "Double bed with white linen, grey and gold cushions and an upholstered headboard, with three abstract paintings above",
    caption: "Double bed with upholstered headboard",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleDeskTv: img("/images/rooms/deluxe-triple-desk-and-tv.jpg", {
    alt: "Wall-mounted flat-screen TV above a long wooden desk with a chair, snack basket, kettle and bottled water",
    caption: "Desk and TV",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleTeaTray: img("/images/rooms/deluxe-triple-tea-tray-and-snacks.jpg", {
    alt: "In-room electric kettle, cups, glasses and two bottles of drinking water on a tray, beside a snack basket and the Aroma pure-veg restaurant menu",
    caption: "Tea tray, water and snacks",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  tripleSeating: img("/images/rooms/deluxe-triple-seating-area.jpg", {
    alt: "Two wooden armchairs and a glass table with newspapers in front of floor-length curtains",
    caption: "Seating area with newspapers",
    kind: "property",
    source: "Original hotel photo supplied by the hotel (WhatsApp, 2 Nov 2026).",
  }),
  heritagePainting: img("/images/heritage/sai-baba-and-bayajabai-painting.jpg", {
    alt: "Painting of Sai Baba seated beneath a tree as Bayajabai Kote kneels before him and offers food on a leaf plate",
    caption: "Bayajabai Kote offering food to Sai Baba — painting",
    kind: "artwork",
    source: "Artwork used on previous website. TODO(hotel): confirm artist / permission to reproduce and add credit.",
  }),
  samadhiMandir: img("/images/original-site/samadhi-mandir-sai-baba.jpg", {
    alt: "Inside the Samadhi Mandir, Shirdi: the Sai Baba idol framed by gilded pillars and arches, with flowers and silver lamps before it",
    caption: "Samadhi Mandir, Shirdi",
    kind: "place",
    source:
      "From the previous website (Samadhi-Mandir-Sai-Baba-Photo-91-1320x880.jpg). Third-party photo, owner unknown. Added at the owner's request, 2 Nov 2026. TODO(hotel): confirm permission to use or replace with your own photo.",
  }),
  ogDefault: img("/images/brand/og-default.jpg", {
    alt: "Sai Shree Hotel logo beside a photo of a spacious guest room",
    kind: "brand",
    source: "Composed from hotel logo and original room photo.",
  }),
} satisfies Record<string, SiteImage>;
