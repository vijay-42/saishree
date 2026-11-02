"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Maps a public image path to its pre-generated WebP variant.
 * `/images/rooms/photo.jpg` + width 640  ->  `/optimized/rooms/photo-w640.webp`
 * Anything else (SVG, external URLs) is returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  const match = src.match(/^\/images\/(.+)\.(jpe?g|png)$/i);
  if (!match) return src;
  return `/optimized/${match[1]}-w${width}.webp`;
}
