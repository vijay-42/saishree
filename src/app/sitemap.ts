import type { MetadataRoute } from "next";
import { publishedFacilities } from "@/data/facilities";
import { galleryIsIndexable } from "@/data/gallery";
import { publishedRooms } from "@/data/rooms";
import { absoluteUrl } from "@/data/site";

export const dynamic = "force-static";

/**
 * Only indexable pages are listed. Facilities and Gallery join automatically
 * once they have verified content; room pages once rooms are verified.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/rooms", 0.9, "weekly"),
    page("/contact", 0.8),
    page("/our-heritage", 0.8),
    page("/about-us", 0.7),
    page("/location", 0.7),
    page("/shirdi-travel-guide", 0.7),
    page("/faqs", 0.6),
    ...(publishedFacilities.length > 0 ? [page("/facilities", 0.6)] : []),
    ...(galleryIsIndexable ? [page("/gallery", 0.5)] : []),
    ...publishedRooms.map((r) => page(`/rooms/${r.slug}`, 0.8)),
  ];
}
