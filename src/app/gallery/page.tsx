import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { Gallery } from "@/components/gallery/Gallery";
import { galleryCategories, galleryImages, galleryIsIndexable } from "@/data/gallery";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Hotel Gallery | Sai Shree Hotel Shirdi",
  description: "Photographs of Sai Shree Hotel in Shirdi — guest rooms and the heritage that inspires us.",
  path: "/gallery",
  image: images.roomWideView,
  // Kept out of search results until the gallery has enough photos to be useful.
  noindex: !galleryIsIndexable,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photos of Sai Shree Hotel"
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
        intro={
          <p>
            Photographs of Sai Shree Hotel. We are adding new photography of our rooms and spaces as property upgrades
            are completed.
          </p>
        }
      />
      <section aria-label="Photo gallery" className="section">
        <div className="container-luxe">
          <Gallery images={galleryImages} categories={galleryCategories} filterable />
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
