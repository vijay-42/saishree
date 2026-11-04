import { attractions } from "@/data/attractions";
import { faqs } from "@/data/faqs";
import { publishedRooms } from "@/data/rooms";
import { absoluteUrl, fullAddress, links, site } from "@/data/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text summary for AI assistants (https://llmstxt.org).
 * Generated from the same data as the website so it never drifts.
 * Note: this is an emerging convention; it does not guarantee visibility in
 * any AI product.
 */
export function GET() {
  const verifiedFaqs = faqs.filter((f) => f.verified);
  const body = `# ${site.name}

> ${site.description}

${site.name} is located at ${fullAddress}. It is a unit of ${site.operator}. The hotel is operational and takes room bookings online (${links.booking}) and by enquiry (phone, WhatsApp, email or the website form).

## Contact

- Phone / WhatsApp: ${site.phone.display}
- Email: ${site.email}
- Address: ${fullAddress}
- Website: ${site.url}

## Main pages

- [Home](${absoluteUrl("/")}): overview of the hotel
- [About Us](${absoluteUrl("/about-us")}): who we are, operator, how booking works
- [Our Heritage](${absoluteUrl("/our-heritage")}): Bayajabai Kote, her service to Sai Baba (Shri Sai Satcharitra, Chapter 8) and her son Tatya Kote Patil
- [Rooms](${absoluteUrl("/rooms")}): accommodation and how to enquire
- [Location](${absoluteUrl("/location")}): address, directions and nearby sacred sites
- [Contact & Enquiry](${absoluteUrl("/contact")}): contact details and room enquiry form
- [FAQs](${absoluteUrl("/faqs")}): common questions about staying at the hotel
- [Shirdi Travel Guide](${absoluteUrl("/shirdi-travel-guide")}): Sai Baba temple, aartis, festivals and travel to Shirdi

## Rooms

${publishedRooms.map((r) => `- [${r.name}](${absoluteUrl(`/rooms/${r.slug}`)}): ${r.shortDescription}`).join("\n")}

Tariffs depend on dates; contact the hotel for current rates.

## Heritage

Bayajabai Kote was an early devotee of Sai Baba in Shirdi. According to Shri Sai Satcharitra (Chapter 8), she searched the woods daily to bring him food, and Sai Baba remembered her service until his Mahasamadhi and cared for her son, Tatya Kote Patil. The hotel stands on Bayaja Bai Kote Road, named after her.

## Nearby sacred sites in Shirdi

${attractions.map((a) => `- ${a.name}: ${a.summary}`).join("\n")}

## FAQs

${verifiedFaqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Not yet published

Tariffs, facilities, check-in/check-out times and distances to attractions are being confirmed by hotel management. Contact the hotel for current details rather than relying on third-party listings.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
