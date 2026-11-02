/**
 * Generates responsive WebP variants for every JPG/PNG in public/images.
 *
 *   public/images/rooms/photo.jpg  ->  public/optimized/rooms/photo-w640.webp (etc.)
 *
 * Also writes src/data/generated/image-dimensions.json so components get
 * correct intrinsic width/height (prevents layout shift).
 *
 * Runs automatically via the "predev" and "prebuild" npm scripts.
 * Unchanged images are skipped, so re-runs are fast.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { ALL_IMAGE_WIDTHS } from "../image-sizes.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC_DIR = path.join(ROOT, "public/images");
const OUT_DIR = path.join(ROOT, "public/optimized");
const MANIFEST = path.join(ROOT, "src/data/generated/image-dimensions.json");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(jpe?g|png)$/i.test(entry.name) ? [full] : [];
  });
}

const files = walk(SRC_DIR);
const dimensions = {};
let generated = 0;

for (const file of files) {
  const rel = path.relative(SRC_DIR, file); // e.g. rooms/photo.jpg
  const publicPath = `/images/${rel.split(path.sep).join("/")}`;
  const meta = await sharp(file).metadata();
  dimensions[publicPath] = { width: meta.width, height: meta.height };

  const base = rel.replace(/\.(jpe?g|png)$/i, "");
  const srcMtime = fs.statSync(file).mtimeMs;

  for (const width of ALL_IMAGE_WIDTHS) {
    const out = path.join(OUT_DIR, `${base}-w${width}.webp`);
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcMtime) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(out);
    generated++;
  }
}

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(dimensions, null, 2) + "\n");
console.log(`[images] ${files.length} source images, ${generated} variants generated.`);
