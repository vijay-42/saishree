# Content & asset checklist

What the website still needs from hotel management. Each item is hidden or shown as "please ask us" until supplied. Nothing was invented to fill the gaps.

## 1. Facts to confirm (edit `src/data/…`)

| # | Item | Where | Current state |
|---|------|-------|---------------|
| 1 | **Room categories**: names, size, bed type, max occupancy, amenities, extra-bed policy | `rooms.ts` | Two drafts copied from the old site (Deluxe Room 250 sq ft; Sai Shree Suite 500 sq ft) are **hidden**. The old site also mentioned "Deluxe Double / Triple / Family" rooms, which conflicts. Confirm, then set `verified: true` |
| 2 | **Facilities** (Wi-Fi, parking, lift, restaurant/dining, room service, 24-h reception, power backup, accessibility, etc.) | `facilities.ts` | Six in-room drafts from the old site are **hidden**. The facilities page is `noindex` until at least one is verified |
| 3 | Check-in and check-out times | `site.ts` → `checkInTime` / `checkOutTime`, and `faqs.ts` | Unknown. The FAQ says "please confirm with us" |
| 4 | Parking availability | `faqs.ts` | Unknown |
| 5 | Exact GPS coordinates of the entrance | `site.ts` → `geo` | Unknown. Maps currently search by address |
| 6 | Google Business Profile URL | `site.ts` → `googleBusinessProfileUrl` | Unknown |
| 7 | Official social media profiles | `site.ts` → `social` | None listed |
| 8 | Walking/driving distances to Samadhi Mandir, Dwarkamai, Chavadi, Gurusthan, bus stand, railway station, airport | `attractions.ts` → `distanceFromHotel` | Blank (not displayed) |
| 9 | **Ownership/heritage wording**: the old site said the hotel is "owned and operated by the descendants of the Bayajabai Kote family", and also "a unit of Alaukik Hotels LLP" with Alaukik taking over operations. The new site says the hotel "draws its identity from her family's story" and is "operated by Alaukik Hotels LLP". Confirm the exact relationship you want stated | `our-heritage/page.tsx`, `about-us/page.tsx`, `faqs.ts` | Conservative wording in use |
| 10 | Credit / permission for the Sai Baba & Bayajabai painting | `images.ts` → `heritagePainting.source` | Reused from old site; artist unknown |
| 11 | Languages spoken by staff | `lib/schema.ts` → `availableLanguage` | Set to English, Hindi, Marathi. **Confirm** |
| 12 | Genuine guest reviews (with permission/source link) | `reviews.ts` | None. Section hidden |
| 13 | Privacy policy legal review (DPDP Act 2023) | `privacy-policy/page.tsx` | Draft |
| 14 | Sign-off for the homepage welcome note: an owner or manager name, or keep "The Sai Shree team" | `components/home/Welcome.tsx` | "The Sai Shree team" |
| 15 | Year the hotel opened, and the owning family's name if they want it shown. Used to make the About page and welcome note more personal | `about-us/page.tsx`, `Welcome.tsx` | Not shown |

## 2. Photography needed

**Received 31 Oct 2026:** 9 room photos: 7 bedroom views (two linen styles) and 2 bathroom photos. They now power the homepage hero, the rooms photo browser, the gallery (with a new Bathrooms category), the About page and the social-share image.

Open questions on these photos:
- The olive-linen and maroon-linen photos: are these **different room types** or the same room dressed differently? Tell us, and room cards can be built per type.
- The older photo (grey headboard, yellow/teal cushions, Aug 2026) is still in the gallery. **Remove it** if that room no longer looks like this after the upgrade (`src/data/gallery.ts`).
- The photos show a wall-mounted TV, work desk, electric kettle and tea tray, telephone, bottled water, glass-screened shower and toiletries. **Confirm** these are standard in all rooms, then set `verified: true` for them in `facilities.ts` to publish the Facilities page.

Full brief for the photographer: **[PHOTO-SHOT-LIST.md](PHOTO-SHOT-LIST.md)**.

Still needed (landscape, 3000px+ wide where possible, no watermarks):

| Priority | Shot | Used for |
|---|---|---|
| ★★★ | Hotel exterior / façade (day + dusk) | Homepage hero, Open Graph image, schema `image` |
| ★★★ | Main entrance with signage | About, Location |
| ✅ | Room wide shots, bed, desk/seating | Received |
| ✅ | Bathroom | Received |
| ★★ | Suite / family room (if different) | Room cards, `/rooms/[slug]` |
| ★★ | Reception / lobby | Gallery (Reception), About |
| ★★ | Corridors, lounges, interior details (heritage touches, artwork, the logo motif) | Gallery (Interiors), Experience section |
| ★★ | Dining area / breakfast (if available) | Gallery (Dining), Facilities |
| ★★ | Bayaja Bai Kote Road street sign / view from hotel | Heritage, Location |
| ★ | Authentic heritage material from the Kote family (with permission) | Heritage page |
| ★ | Team / hosts welcoming guests (with consent) | About |

Gallery behaviour: the homepage gallery section appears at **4+** photos. The gallery page becomes indexable (and enters the sitemap) at **6+** photos. **Both are now active (11 photos).** Both thresholds are in `gallery.ts`.

## 3. Assets intentionally NOT reused from the old site

> **Reused at the owner's request (2 Nov 2026):** the Samadhi Mandir photo (third-party, owner unknown) is on the Shirdi travel guide. **TODO(hotel):** confirm permission for the Samadhi Mandir photo.

| Asset | Reason |
|---|---|
| `Gemini_Generated_Image…png` ("Opening Soon" lobby banner) | AI-generated image of a lobby, so it does not show the real property. Also says "opening soon". Briefly added on 2 Nov 2026, then removed at the owner's request |
| `SAI BABA IMAGE.jpg` | Unknown source / rights |
| Getty stock image (breakfast tray) | Stock photo presented as a room |
| `blob.png` | Duplicate of the room photo with white padding |
