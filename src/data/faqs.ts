import { fullAddress, site } from "./site";

/**
 * FAQs. `verified: false` marks answers that still need a fact from the hotel
 * (they are shown with a "please confirm with us" answer, and are left out of
 * FAQPage structured data).
 * `home: true` shows the question in the homepage FAQ section.
 */
export type Faq = {
  question: string;
  answer: string;
  verified: boolean;
  home?: boolean;
  /** Short note for editors: what needs confirming. Not rendered. */
  todo?: string;
};

export const faqs: Faq[] = [
  {
    question: "Where is Sai Shree Hotel located?",
    answer: `Sai Shree Hotel is in Shirdi, Maharashtra. The address is ${fullAddress}. The road is named after Bayajabai Kote, the devotee whose family's story inspires the hotel.`,
    verified: true,
    home: true,
  },
  {
    question: "How can I enquire about a room?",
    answer: `You can book online with the Book Now button, or enquire directly. Call ${site.phone.display}, message us on WhatsApp on the same number, email ${site.email}, or send the enquiry form on our Contact page with your dates and number of guests. Our team will reply to confirm availability and tariff.`,
    verified: true,
    home: true,
  },
  {
    question: "What room options are available?",
    answer:
      "We have three room types: the Deluxe Double (250 sq. ft., king-size bed, for two guests), the Deluxe Triple (for three guests) and the Sai Shree Suite (500 sq. ft., king-size bed, separate living room and two bathrooms, suited to families). An extra bed can be arranged on request. Please call or WhatsApp us for availability and tariffs for your dates.",
    verified: true,
    home: true,
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Please confirm the current check-in and check-out timings with our team when you enquire. We will share them along with your booking confirmation.",
    verified: false,
    home: true,
    todo: "Add confirmed check-in / check-out times (also set site.checkInTime / checkOutTime).",
  },
  {
    question: "How can I contact the hotel?",
    answer: `Phone and WhatsApp: ${site.phone.display}. Email: ${site.email}. You can also use the enquiry form on our Contact page.`,
    verified: true,
    home: true,
  },
  {
    question: "What attractions are near the hotel?",
    answer:
      "Sai Shree Hotel is in Shirdi, home to the Shri Saibaba Sansthan temple complex: the Samadhi Mandir, Dwarkamai, Chavadi and Gurusthan, as well as Lendi Baug and Khandoba Mandir. Ask our team for directions from the hotel.",
    verified: true,
    home: true,
    todo: "Add verified distances from the hotel once measured.",
  },
  {
    question: "What is Sai Shree Hotel's connection with Bayajabai Kote?",
    answer:
      "Bayajabai Kote was a devotee in Shirdi who, according to Shri Sai Satcharitra (Chapter 8), searched the woods every day to feed the young Sai Baba. Sai Shree Hotel stands on the road named after her and draws its spirit of hospitality from her family's story.",
    verified: true,
  },
  {
    question: "Who operates Sai Shree Hotel?",
    answer: "Sai Shree Hotel is a unit of Alaukik Hotels LLP.",
    verified: true,
  },
  {
    question: "Can I book a room online?",
    answer:
      "Yes. Use the Book Now button on our website to check live availability and book a room online. You can also send an enquiry by phone, WhatsApp, email or the website form, and our team will confirm availability and tariff with you directly.",
    verified: true,
  },
  {
    question: "Is Sai Shree Hotel open for bookings?",
    answer: "Yes. Sai Shree Hotel is operational. Contact us with your travel dates to check availability.",
    verified: true,
  },
  {
    question: "How do I get to Shirdi?",
    answer:
      "Shirdi is served by Shirdi Airport, by Sainagar Shirdi railway station, and by road from cities across Maharashtra. See our Shirdi Travel Guide for details.",
    verified: true,
  },
  {
    question: "Is parking available at the hotel?",
    answer: "Please ask our team about parking when you enquire.",
    verified: false,
    todo: "Confirm whether on-site parking is available.",
  },
];

export const homeFaqs = faqs.filter((f) => f.home);

/** Strip editor-only fields before passing FAQs to client components. */
export const toQA = (list: Faq[]) => list.map(({ question, answer }) => ({ question, answer }));
