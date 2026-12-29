import {
  AppWindow,
  Images,
  Megaphone,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceSlug =
  | "website-development"
  | "app-development"
  | "digital-marketing"
  | "social-media-posts"
  | "graphic-design";

export type Service = {
  slug: ServiceSlug;
  name: string;
  icon: LucideIcon;
  /** One line, used in the menu. */
  short: string;
  /** Two sentences, used on the home page. */
  summary: string;
  /** Page heading. */
  headline: string;
  intro: string;
  includes: { title: string; text: string }[];
  goodFit: string[];
  photo: string;
  /** Tailwind background for panels that hold this service's artwork. */
  tone: string;
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website development",
    icon: AppWindow,
    short: "Company sites, online stores, web portals",
    summary:
      "Company sites, online stores and web portals. We design them, code them and leave you with an editor your staff can use without calling us.",
    headline: "Websites that load fast and are easy to update",
    intro:
      "We design and code your site from the first page layout to launch day. You can change text, photos and products yourself afterwards.",
    includes: [
      { title: "Page design", text: "Layouts for phone, tablet and desktop, approved by you before any code is written." },
      { title: "Development", text: "Hand-built front end and back end, with a content editor behind it." },
      { title: "Online store", text: "Products, cart, checkout and order emails when you sell online." },
      { title: "Search setup", text: "Page titles, descriptions, sitemap and redirects from your old site." },
      { title: "Hosting and domain", text: "We connect the domain, set up hosting and switch on HTTPS." },
      { title: "Handover", text: "A walkthrough of the editor, plus every login in your name." },
    ],
    goodFit: [
      "Your current site is slow or looks broken on phones",
      "You want to start taking orders online",
      "Every small text change means emailing a developer",
    ],
    photo: "/images/sofa.jpg",
    tone: "bg-mist",
  },
  {
    slug: "app-development",
    name: "App development",
    icon: Smartphone,
    short: "iPhone and Android apps, plus the back end",
    summary:
      "iPhone and Android apps, the server behind them and the admin screens your team runs them from. We also handle the store submissions.",
    headline: "Mobile apps, from first sketch to the app stores",
    intro:
      "We plan the screens, build the app for iPhone and Android, and take it through store review. The admin panel and server come with it.",
    includes: [
      { title: "Screen planning", text: "Every screen mapped and clickable before development starts." },
      { title: "iPhone and Android", text: "One project that covers both platforms." },
      { title: "Back end", text: "Accounts, data, payments and notifications." },
      { title: "Admin panel", text: "A web dashboard where your team manages users and content." },
      { title: "Store submission", text: "Listings, screenshots and the review process on both stores." },
      { title: "Updates", text: "Fixes and new features after launch, when you need them." },
    ],
    goodFit: [
      "Customers book, order or track something with you",
      "Your staff still run a daily job on paper or in a spreadsheet",
      "You have an app idea and need to know what to build first",
    ],
    photo: "/images/bike.jpg",
    tone: "bg-lilac",
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing",
    icon: Megaphone,
    short: "Search, paid ads and email campaigns",
    summary:
      "Search rankings, Google and Meta ads, and email. You see what was spent, what came back and what we plan to change next.",
    headline: "Get found by people who are already looking",
    intro:
      "We work on your search rankings, run your ads and write your emails. Reports are in plain language: what we spent, what it brought in, what changes next.",
    includes: [
      { title: "Search engine optimisation", text: "Technical fixes, page content and local listings." },
      { title: "Google Ads", text: "Search and shopping campaigns, with the budget cap set by you." },
      { title: "Meta ads", text: "Facebook and Instagram campaigns with artwork from our own designers." },
      { title: "Email campaigns", text: "Welcome, reminder and offer emails that match your brand." },
      { title: "Landing pages", text: "A page built for the ad, so clicks land somewhere useful." },
      { title: "Tracking and reports", text: "Calls, forms and sales tracked and explained." },
    ],
    goodFit: [
      "Your site is live but the phone is quiet",
      "You pay for ads and can't tell which ones work",
      "Competitors show up above you in local search",
    ],
    photo: "/images/lattes.jpg",
    tone: "bg-marigold",
  },
  {
    slug: "social-media-posts",
    name: "Social media posts",
    icon: Images,
    short: "Monthly posts, stories, reels and captions",
    summary:
      "A month of posts, stories and reels planned, designed and captioned ahead of time. You approve the calendar and we publish it.",
    headline: "A full month of posts, ready before it starts",
    intro:
      "We plan the calendar, design the posts and write the captions. You approve everything in one sitting, then we publish on schedule.",
    includes: [
      { title: "Content calendar", text: "Topics and dates for the month in a single view." },
      { title: "Post design", text: "Feed posts and carousels in your colours and fonts." },
      { title: "Stories and reels", text: "Short vertical video and story sets." },
      { title: "Captions", text: "Written in your voice, in the languages your customers read." },
      { title: "Scheduling", text: "Published for you at the times your followers are online." },
      { title: "Templates", text: "Editable files for the posts you want to make yourself." },
    ],
    goodFit: [
      "Your last post was weeks ago",
      "Posts look different depending on who made them",
      "You have good products and no time to show them",
    ],
    photo: "/images/coffee-hands.jpg",
    tone: "bg-sky",
  },
  {
    slug: "graphic-design",
    name: "Graphic design",
    icon: PenTool,
    short: "Logos, packaging, print and brand guides",
    summary:
      "Logos, packaging, brochures, menus and signs. Final files arrive sorted for print and for screen, with a short guide to using them.",
    headline: "Logos, packaging and print that belong together",
    intro:
      "From a new logo to a shelf of packaging, we design the pieces people see and hold. You get print-ready files and a guide that keeps things consistent.",
    includes: [
      { title: "Logo design", text: "Several directions, refined to one, delivered in every format." },
      { title: "Brand guide", text: "Colours, type and spacing rules on a few clear pages." },
      { title: "Packaging", text: "Boxes, labels and bags, set up to your printer's spec." },
      { title: "Print", text: "Business cards, brochures, menus and flyers." },
      { title: "Signs and displays", text: "Shopfronts, banners and event stands." },
      { title: "Presentations", text: "Pitch decks and company profiles in editable files." },
    ],
    goodFit: [
      "You are opening something new and need a name on the door",
      "Your logo only exists as a blurry JPEG",
      "Your packaging gets lost next to the competition",
    ],
    photo: "/images/pottery.jpg",
    tone: "bg-blush",
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
