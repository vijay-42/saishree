/**
 * Post-build step for the static export in out/:
 *  - removes the placeholder room page (see src/app/rooms/[slug]/page.tsx)
 *  - every internal link (href) resolves to a generated page or file
 *  - every image/srcset/asset URL exists
 *  - every page has exactly one <h1>, a <title>, a meta description and a canonical
 * Exits with code 1 on any problem.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
if (!fs.existsSync(OUT)) {
  console.error("[check] out/ not found — run next build first");
  process.exit(1);
}
// Static export requires at least one /rooms/[slug] page. While no rooms are
// verified, a placeholder is generated — delete it so it is never deployed.
for (const f of fs.readdirSync(path.join(OUT, "rooms"), { withFileTypes: true })) {
  if (f.name.startsWith("__no-verified-rooms__")) fs.rmSync(path.join(OUT, "rooms", f.name), { recursive: true, force: true });
}

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(OUT);
const html = files.filter((f) => f.endsWith(".html"));

const exists = (url) => {
  const clean = decodeURIComponent(url.split("#")[0].split("?")[0]);
  if (clean === "" || clean === "/") return fs.existsSync(path.join(OUT, "index.html"));
  const p = path.join(OUT, clean);
  return fs.existsSync(p) && fs.statSync(p).isFile() ? true : fs.existsSync(`${p}.html`) || fs.existsSync(path.join(p, "index.html"));
};

const problems = [];
for (const file of html) {
  const page = "/" + path.relative(OUT, file).replace(/index\.html$/, "").replace(/\.html$/, "");
  if (/^\/(404|_not-found)/.test(page)) continue;
  const src = fs.readFileSync(file, "utf8");
  const urls = new Set();
  for (const m of src.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) urls.add(m[1]);
  for (const m of src.matchAll(/\ssrcSet="([^"]+)"|\ssrcset="([^"]+)"/g)) (m[1] ?? m[2]).split(",").forEach((c) => urls.add(c.trim().split(" ")[0]));
  for (const u of urls) {
    if (!u.startsWith("/") || u.startsWith("//")) continue;
    if (!exists(u.replace(/&amp;/g, "&"))) problems.push(`${page}: broken link/asset ${u}`);
  }
  const h1 = (src.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${page}: expected 1 <h1>, found ${h1}`);
  if (!/<title>[^<]+<\/title>/.test(src)) problems.push(`${page}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(src)) problems.push(`${page}: missing meta description`);
  if (!/<link rel="canonical"/.test(src)) problems.push(`${page}: missing canonical`);
}

if (problems.length) {
  console.error(`[check] ${problems.length} problem(s):\n` + problems.map((p) => "  - " + p).join("\n"));
  process.exit(1);
}
console.log(`[check] ${html.length} HTML files OK — links, assets, h1, title, description, canonical.`);
