import { images, type SiteImage } from "./images";

export type GalleryCategory = "Hotel Exterior" | "Rooms" | "Bathrooms" | "Reception" | "Interiors" | "Dining" | "Heritage";

export type GalleryImage = SiteImage & { category: GalleryCategory };

/**
 * Gallery photos. Categories with no photos are hidden automatically.
 * TODO(hotel): add exterior, entrance, reception, interiors and dining photos. See docs/CONTENT-CHECKLIST.md.
 */
export const galleryImages: GalleryImage[] = [
  { ...images.roomWideView, category: "Rooms" },
  { ...images.tripleBeds, category: "Rooms" },
  { ...images.bathroomShower, category: "Bathrooms" },
  { ...images.roomMaroonLinen, category: "Rooms" },
  { ...images.roomOliveLinen, category: "Rooms" },
  { ...images.heritagePainting, category: "Heritage" },
  { ...images.roomBedTvMirror, category: "Rooms" },
  { ...images.roomDeskSeating, category: "Rooms" },
  { ...images.bathroomVanity, category: "Bathrooms" },
  { ...images.roomBedWardrobe, category: "Rooms" },
  { ...images.roomWorkDesk, category: "Rooms" },
  { ...images.guestRoomPortrait, category: "Rooms" },
  { ...images.roomGreyHeadboardWardrobe, category: "Rooms" },
  { ...images.tripleWideView, category: "Rooms" },
  { ...images.tripleBedPortrait, category: "Rooms" },
  { ...images.tripleBedsAngled, category: "Rooms" },
  { ...images.tripleDeskTv, category: "Rooms" },
  { ...images.tripleTeaTray, category: "Rooms" },
  { ...images.tripleSeating, category: "Rooms" },
];

/** Photo set for the rooms photo browser (homepage + /rooms). */
export const roomPhotos = [
  images.roomWideView,
  images.tripleBeds,
  images.roomMaroonLinen,
  images.tripleWideView,
  images.roomOliveLinen,
  images.roomBedTvMirror,
  images.roomDeskSeating,
  images.roomBedWardrobe,
  images.roomWorkDesk,
  images.bathroomShower,
  images.bathroomVanity,
];

export const galleryCategories = (
  ["Hotel Exterior", "Rooms", "Bathrooms", "Reception", "Interiors", "Dining", "Heritage"] as GalleryCategory[]
).filter((c) => galleryImages.some((i) => i.category === c));

/**
 * The gallery page is set to `noindex` and the homepage gallery section is
 * hidden until there are enough photos to be useful.
 */
export const GALLERY_MIN_PHOTOS_TO_INDEX = 6;
export const GALLERY_MIN_PHOTOS_FOR_HOME = 4;
export const galleryIsIndexable = galleryImages.length >= GALLERY_MIN_PHOTOS_TO_INDEX;
