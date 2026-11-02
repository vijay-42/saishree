import type { Metadata } from "next";
import { images, type SiteImage } from "@/data/images";
import { absoluteUrl, site } from "@/data/site";

type PageMetaInput = {
  /** Full <title>, used as-is (no template) so every page title is deliberate. */
  title: string;
  description: string;
  /** Route path, e.g. "/rooms". Used for the canonical URL. */
  path: string;
  image?: SiteImage;
  /** Keep the page out of search results (thin or utility pages). */
  noindex?: boolean;
};

export function buildMetadata({ title, description, path, image = images.ogDefault, noindex }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = { url: absoluteUrl(image.src), width: image.width, height: image.height, alt: image.alt };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
