/**
 * Everything brand-specific lives here. Rename the company once in `name`
 * and the header, footer, page titles and copy all follow.
 */
export const site = {
  name: "Softeee",
  description:
    "A software house for websites, mobile apps, digital marketing, social media posts and graphic design.",
  // Leave a value empty and it stays hidden on the site.
  url: "",
  email: "",
  phone: "",
  address: "",
  social: [] as { label: string; href: string }[],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "How we work", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
