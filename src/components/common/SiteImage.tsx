import Image from "next/image";
import type { SiteImage as SiteImageData } from "@/data/images";
import { cn } from "@/lib/utils";

type Props = {
  image: SiteImageData;
  sizes: string;
  className?: string;
  /** Fill the parent (parent must be positioned and sized). */
  fill?: boolean;
  /** Above-the-fold LCP image: load eagerly with high priority. */
  priority?: boolean;
  objectPosition?: string;
};

/** next/image with dimensions and alt text taken from the image registry. */
export function SiteImage({ image, sizes, className, fill, priority, objectPosition }: Props) {
  const common = {
    src: image.src,
    sizes,
    quality: 75,
    ...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const }),
    style: objectPosition ? { objectPosition } : undefined,
  };
  if (fill) {
    return <Image {...common} alt={image.alt} fill className={cn("object-cover", className)} />;
  }
  return <Image {...common} alt={image.alt} width={image.width} height={image.height} className={cn("h-auto w-full", className)} />;
}
