// Shared by next.config.ts (srcset widths) and scripts/optimize-images.mjs (files generated).
// Keep them in one place so every width next/image requests actually exists on disk.
export const IMAGE_DEVICE_SIZES = [640, 828, 1080, 1280, 1920];
export const IMAGE_SIZES = [128, 256, 384];
export const ALL_IMAGE_WIDTHS = [...IMAGE_SIZES, ...IMAGE_DEVICE_SIZES];
