# Deployment

The site builds to static files in `out/`. Any static host works. **Do not change DNS or deploy to production without sign-off from hotel management.**

## 1. Before deploying

1. Set environment variables (see `.env.example`) in the host dashboard:
   - `NEXT_PUBLIC_SITE_URL=https://saishreehotel.com`
   - `NEXT_PUBLIC_ENQUIRY_ENDPOINT` + `NEXT_PUBLIC_ENQUIRY_ACCESS_KEY`. Without these, the form falls back to WhatsApp.
   - `NEXT_PUBLIC_GA_ID` (optional), `NEXT_PUBLIC_GSC_VERIFICATION` (optional)
2. `npm run build`. This must finish with `[check] … OK`.
3. Send a real test enquiry on a staging URL and confirm it arrives in the hotel inbox.

## 2. Hosting options

| Host | Build command | Output | Redirects file |
|---|---|---|---|
| **Cloudflare Pages** (recommended: free, fast in India) | `npm run build` | `out` | `public/_redirects` (auto-copied) |
| Netlify | `npm run build` | `out` | `public/_redirects` |
| Vercel | `npm run build` | `out` | `vercel.json` |
| Apache / cPanel (e.g. GoDaddy hosting) | build locally, upload `out/` contents to `public_html/` | — | `public/.htaccess` (auto-copied) |

Node 20+ is required for the build.

## 3. Go-live checklist

- [ ] Staging URL reviewed and approved by hotel management
- [ ] Test enquiry received in the inbox; WhatsApp and call buttons tested on a phone
- [ ] DNS pointed to the new host (keep the old GoDaddy site until DNS has propagated)
- [ ] HTTPS active. `http://` and `www.` redirect to `https://saishreehotel.com`
- [ ] Old URLs return 301 (see `docs/SEO-MIGRATION.md`)
- [ ] `https://saishreehotel.com/robots.txt`, `/sitemap.xml` and `/llms.txt` load
- [ ] Search Console verified, sitemap submitted
- [ ] PageSpeed Insights run on `/`, `/rooms`, `/contact` (mobile). Target LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1
- [ ] Google Business Profile website link updated

## 4. Analytics events (GA4)

Loaded only after the visitor accepts the cookie notice. Events: `generate_lead` (form sent), `click_call`, `click_whatsapp`, `click_email`, `click_enquire`, `click_room_enquiry`, `click_directions`. In GA4, mark `generate_lead`, `click_call` and `click_whatsapp` as key events.

## 5. Test results at handover (31 Oct 2026, local build)

- `next build`, TypeScript, ESLint: pass, no errors
- Post-build check: 13 pages, all internal links/images valid, one `<h1>`, title, description and canonical on every page
- Browser tests (Chrome): 67/67 passed (incl. hero slideshow pause, full-screen viewer, filmstrip scroll + keyboard focus, copy address, aarti countdown, reduced-motion behaviour), including the "Plan your stay" → pre-filled form flow, header hide/show and back-to-top at desktop and mobile sizes. Covers mobile menu (focus, Escape, close on navigate), accordion, lightbox keyboard nav, click-to-load map, form validation, WhatsApp fallback, endpoint success and error states, structured data
- No horizontal overflow at 390 px and 1440 px
- Lighthouse (mobile, simulated): Accessibility 100, Best Practices 100, SEO 100 on all pages tested. Performance 79–91 (home 84 with full motion). CLS 0. Reduced-motion users see all content immediately. Measured LCP with 4× CPU and slow-network throttling ≈ 1.0–1.1 s (Lighthouse's simulation estimates 3.6 s). Re-test with PageSpeed Insights on the live domain, where CDN caching and compression apply.
