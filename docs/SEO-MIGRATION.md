# SEO migration & keyword plan

## 1. Old site inventory (crawled 31 Oct 2026)

The old site was built with GoDaddy Website Builder. Its sitemap index listed `sitemap.website.xml` and `sitemap.ols.xml`.

| Old URL | Title | Meta description | Notes |
|---|---|---|---|
| `/` | Heritage Hospitality Hotel Sai Shree in Shirdi | Discover heritage hospitality at Sai Shree Hotel in Shirdi. A unique blend of comfort and devotion awaits. Book your stay! | Heritage story, contact. Said "Opening soon" |
| `/about-sai-shree-hotel` | Heritage Hospitality Hotel Sai Shree in Shirdi | (same as home) | Duplicate of homepage content |
| `/sai-shree-accmommodation` | Sai Shree Hotel Accommodation: Comfortable Stay in Shirdi | Experience the best Sai Shree Hotel accommodation… Deluxe Rooms and family-friendly options. | Misspelt URL. Room drafts |
| `/sai-temple-information` | Sai Baba Temple Information \| Sai Shree Hotel | Discover Sai Baba Temple Information, a sacred pilgrimage site in Shirdi… | Temple history, complex, aartis, festivals |
| `/ols/products` | Online store (empty) | — | GoDaddy store stub |

All useful content (heritage story, address/phone/email/WhatsApp, temple information, room drafts) was carried into the new site, verified where possible, or parked as hidden drafts.

**Indexed pages and backlinks:** not accessible without Search Console / a backlink tool. Before launch, export *Pages* and *Links* from Google Search Console for the old property and confirm every URL with impressions is in the map below.

## 2. 301 redirect map

| Old URL | New URL |
|---|---|
| `/about-sai-shree-hotel` | `/about-us` |
| `/sai-shree-accmommodation` (and the correct spelling) | `/rooms` |
| `/sai-temple-information` | `/shirdi-travel-guide` |
| `/ols/*` | `/` |
| `/sitemap.website.xml`, `/sitemap.ols.xml` | `/sitemap.xml` |
| `http://`, `www.` | `https://saishreehotel.com/…` |

Implemented in three formats (use the one matching your host):
- `public/_redirects`: Netlify, Cloudflare Pages
- `public/.htaccess`: Apache / cPanel (e.g. GoDaddy Linux hosting)
- `vercel.json`: Vercel

## 3. New URL structure

| URL | Indexed | Primary intent |
|---|---|---|
| `/` | yes | Brand + "hotel in Shirdi" |
| `/rooms` | yes | Rooms / accommodation in Shirdi |
| `/rooms/[slug]` | when a room is verified | Specific room type |
| `/our-heritage` | yes | Bayajabai Kote / heritage hotel in Shirdi |
| `/about-us` | yes | About the hotel / operator |
| `/location` | yes | Hotel location, directions, nearby sacred sites |
| `/contact` | yes | Contact / enquiry |
| `/faqs` | yes | Hotel questions |
| `/shirdi-travel-guide` | yes | Shirdi temple, aartis, travel (informational) |
| `/facilities` | when facilities are verified | Hotel facilities |
| `/gallery` | at 6+ photos | Photos |
| `/privacy-policy` | no | Legal |

## 4. Keyword map (one intent per page)

| Keyword theme | Target page | Notes |
|---|---|---|
| sai shree hotel shirdi, sai shree hotel | `/` | Brand. Title starts with the brand |
| hotel in shirdi, hotels in shirdi, accommodation in shirdi | `/` (primary), `/rooms` (supporting) | Highly competitive. Local pack (Google Business Profile) matters more than on-page |
| rooms in shirdi, family stay in shirdi | `/rooms` | Strengthens once real room data and photos are published |
| hotels near sai baba temple | `/location` | Add measured distances to strengthen |
| heritage hotel in shirdi, bayajabai kote | `/our-heritage` | Unique, low-competition theme with a strong brand differentiator |
| shirdi aarti timings, shirdi travel guide, how to reach shirdi | `/shirdi-travel-guide` | Informational; feeds internal links to rooms/contact |

**Keyword validation status:** no keyword-volume tool was connected during the build, so search volumes have **not** been validated. Within 4–8 weeks of launch, check them in Google Keyword Planner and in Search Console → Performance → Queries, then adjust titles and headings to match how guests actually search.

## 5. Launch-day SEO steps

1. Deploy, then test every redirect above with `curl -I https://saishreehotel.com/about-sai-shree-hotel` (expect `301` → new URL).
2. Google Search Console: verify the domain property (DNS), submit `https://saishreehotel.com/sitemap.xml`, and request indexing for `/`, `/rooms`, `/our-heritage`.
3. Remove any old GoDaddy sitemap submissions in Search Console.
4. Validate structured data with the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) on `/`, `/faqs`, `/our-heritage`.
5. Google Business Profile: set the website to `https://saishreehotel.com/`, and make sure name, address and phone match `src/data/site.ts` exactly.
6. Update the website link on other listings (OTAs, directories, social profiles).
7. Monitor Search Console → Pages for 404s weekly for the first month.

## 6. Structured data in use

- Every page: `Hotel` + `Organization` (Alaukik Hotels LLP) + `WebSite` graph
- Inner pages: `BreadcrumbList`
- `/faqs`: `FAQPage` (verified answers only). Google currently shows FAQ rich results mainly for authoritative government/health sites, so expect no visual rich result. The markup still helps machines understand the content.
- `/our-heritage`, `/shirdi-travel-guide`: `Article`
- `/rooms/[slug]`: `HotelRoom` (only verified rooms)
- Not used (deliberately): ratings, reviews, prices, star rating, availability
