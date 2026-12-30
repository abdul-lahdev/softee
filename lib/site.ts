/**
 * Everything brand-specific lives here. Rename the company once in `name`
 * and the header, footer, page titles and copy all follow.
 */
export const site = {
  name: "Softeee",
  description:
    "A software house for custom websites, CMS, CRM and LMS platforms, brand design and search marketing.",
  /**
   * DUMMY DATA SWITCH. While true, search engines are told not to index the
   * site, and dummy ratings and contact details stay out of structured data.
   * Set to false once the values below and in lib/content.ts are real.
   */
  placeholder: true,
  url: "",
  // Dummy contact details. Leave a value empty and it stays hidden.
  email: "hello@example.com",
  phone: "+1 (555) 010-0123",
  address: "Office 12, Example Street, Your City",
  /** Calendly or similar. While empty, "Book a call" opens the contact page. */
  bookingUrl: "",
  /** Dummy profiles: replace each link with your own page. */
  social: [
    { label: "Clutch", href: "https://clutch.co" },
    { label: "Google reviews", href: "https://www.google.com/maps" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
  ] as { label: string; href: string }[],
};

export const bookingHref = site.bookingUrl || "/contact";

export type NavItem =
  | { label: string; href: string }
  | { label: string; menu: "web" | "design" | "growth" };

export const nav: NavItem[] = [
  { label: "Core Web", menu: "web" },
  { label: "Design", menu: "design" },
  { label: "SEO/AEO/GEO", menu: "growth" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Pricing", href: "/#pricing" },
];
