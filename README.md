# Sai Shree Hotel — website

Static Next.js website for Sai Shree Hotel, Shirdi (saishreehotel.com).

- **Stack:** Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4, Framer Motion, Lucide, React Hook Form + Zod
- **Output:** plain HTML/CSS/JS in `out/`, deployable to any static host
- **Booking model:** enquiry only (form, phone, WhatsApp, email). No booking engine.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build                # builds out/ and runs link/SEO checks
npm start                    # serve out/ locally
```

| Script | What it does |
| --- | --- |
| `npm run images` | Generates responsive WebP files in `public/optimized/` (runs automatically before dev/build) |
| `npm run build` | Static export to `out/`, then `scripts/check-links.mjs` checks every link, image, `<h1>`, title, description and canonical |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |

## Where to edit content

Business facts live in **`src/data/`**. Pages read from these files, so update once and it changes everywhere (pages, structured data, `llms.txt`).

| File | Contents |
| --- | --- |
| `site.ts` | Name, phone, WhatsApp, email, address, coordinates, check-in/out times, social links |
| `rooms.ts` | Room types. A room is published only when `verified: true` |
| `facilities.ts` | Facilities. Published only when `verified: true` |
| `faqs.ts` | FAQs. Unverified answers are kept out of FAQ structured data |
| `gallery.ts` / `images.ts` | Photos, alt text and image sources |
| `attractions.ts` | Shirdi sacred sites (distances left blank until measured) |
| `reviews.ts` | Genuine guest reviews only. Section is hidden while empty |
| `navigation.ts` | Header and footer links |

**Content rule:** never add guessed facts. Leave unknown values `null` or `verified: false`. They stay hidden until confirmed. Search the code for `TODO(hotel)` to find every open item.

### Adding photos

1. Put the original JPG/PNG in `public/images/<folder>/` with a descriptive file name.
2. Register it in `src/data/images.ts` with honest alt text and its source.
3. Add it to `galleryImages` in `src/data/gallery.ts` to show it in the gallery.

Only real photos of the property may be marked `kind: "property"`. Do not use stock or AI-generated images to represent the hotel.

## Project structure

```
src/app/            pages, sitemap.ts, robots.ts, llms.txt route, icons
src/components/     layout, common, home, heritage, rooms, facilities, gallery, enquiry, seo
src/data/           all business content (see above)
src/lib/            metadata, JSON-LD schema, validation, enquiry delivery, analytics, image loader
scripts/            image optimisation, post-build checks
public/             images, redirects (_redirects, .htaccess), headers
docs/               content checklist, SEO migration, deployment
```

## Motion & interaction

Kept deliberately light. Most effects are pure CSS (`src/app/globals.css` → "Motion system"), so they run before JavaScript loads. All of them switch off when the visitor's device has "reduce motion" turned on.

| Effect | Where | Built with |
|---|---|---|
| Hero: masked word reveal, cross-fading photo slideshow with slow zoom, progress bars and pause button, scroll parallax/fade, turning monogram | `home/Hero.tsx`, `home/HeroSlideshow.tsx` | CSS + React |
| Section headings slide up from behind a mask | `common/MaskReveal.tsx` (used by `SectionHeading`) | Framer Motion |
| "Inside Sai Shree" filmstrip: pinned sideways scroll on desktop, swipe row on mobile | `gallery/Filmstrip.tsx` | Framer Motion |
| Full-screen photo viewer (keys, swipe, thumbnails) shared by gallery, room browser and filmstrip | `gallery/Lightbox.tsx` | `<dialog>` + Framer Motion |
| Room photo browser (thumbnails, arrows, swipe, full screen) | `rooms/RoomPhotoBrowser.tsx` | Framer Motion |
| Live aarti timeline with Shirdi time and countdown (approximate) | `common/AartiDay.tsx` | React |
| Magnetic CTA buttons | `common/Magnetic.tsx` | Framer Motion |
| Copy-address button with confirmation | `common/CopyButton.tsx` | React |
| Floating WhatsApp button (desktop) | `layout/FloatingWhatsApp.tsx` | CSS |
| Footer outline wordmark reveal | `layout/Footer.tsx` | Framer Motion |
| "Plan your stay" bar: dates, guest/room steppers, night count, then a pre-filled enquiry form | `home/StayPlanner.tsx` | React |
| Header hides on scroll down, returns on scroll up | `layout/Header.tsx` | React |
| Curtain-wipe image reveals, staggered lists, fade-ups | `common/Reveal.tsx` | Framer Motion |
| Heritage timeline with scroll-drawn gold line | `heritage/HeritageTimeline.tsx` | Framer Motion |
| Reading progress bar + live "On this page" highlight | `common/ReadingProgress.tsx`, `common/TableOfContents.tsx` | Framer / IntersectionObserver |
| Teachings marquee (pauses on hover) | `common/Marquee.tsx` | CSS |
| Pointer-following glow on the closing CTA | `common/Spotlight.tsx` | CSS variables |
| Button colour sweep, link underline draw, card hovers | `globals.css` (`.btn-sweep`, `.link-draw`) | CSS |
| Lightbox swipe + slide/fade | `gallery/Gallery.tsx` | Framer Motion |
| Page-to-page fade | `app/layout.tsx` (`<ViewTransition default="page">`) | React View Transitions |
| Back-to-top button with progress ring | `common/BackToTop.tsx` | React |

## Docs

- [docs/CONTENT-CHECKLIST.md](docs/CONTENT-CHECKLIST.md): information and photos still needed from the hotel
- [docs/SEO-MIGRATION.md](docs/SEO-MIGRATION.md): old → new URL map, keyword map, launch SEO steps
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): hosting, environment variables, go-live checklist
