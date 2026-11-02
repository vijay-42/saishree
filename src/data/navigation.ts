export type NavItem = { label: string; href: string; description?: string };
export type NavEntry = NavItem & { children?: NavItem[] };

/** Primary navigation (header). Entries with `children` open a dropdown. */
export const mainNav: NavEntry[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us", description: "Who we are and how we welcome guests" },
      { label: "Our Heritage", href: "/our-heritage", description: "The story of Bayajabai Kote and Sai Baba" },
    ],
  },
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Plan Your Visit",
    href: "/location",
    children: [
      { label: "Location", href: "/location", description: "Bayaja Bai Kote Road and how to reach us" },
      { label: "Shirdi Travel Guide", href: "/shirdi-travel-guide", description: "Sacred sites, aarti times and darshan tips" },
      { label: "FAQs", href: "/faqs", description: "Enquiries, location and your stay" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

/** Footer link groups. */
export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "The Hotel",
    items: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Heritage", href: "/our-heritage" },
      { label: "Rooms", href: "/rooms" },
      { label: "Facilities", href: "/facilities" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Plan Your Visit",
    items: [
      { label: "Location", href: "/location" },
      { label: "Shirdi Travel Guide", href: "/shirdi-travel-guide" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact & Enquiry", href: "/contact" },
    ],
  },
];
