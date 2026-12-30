/**
 * DUMMY CONTENT. Stats, case studies, reviews and prices in this file are
 * samples. Replace them with real ones, then set `placeholder` to false in
 * lib/site.ts.
 */
import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  HeartPulse,
  Plane,
  Rocket,
  Scale,
  ShoppingCart,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "./services";

export const stats = [
  { value: 50, suffix: "+", label: "projects delivered" },
  { value: 98, suffix: "%", label: "client retention" },
  { value: 5, suffix: "+", label: "years of experience" },
  { value: 100, suffix: "%", label: "ownership, guaranteed" },
];

export const tools = ["WordPress", "Shopify", "React", "Next.js", "Laravel", "Figma", "HubSpot"];

export const caseFilters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web & CMS" },
  { id: "systems", label: "CRM & LMS" },
  { id: "branding", label: "Branding & design" },
] as const;

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  filter: "web" | "systems" | "branding";
  service: ServiceSlug;
  /** Shown instead of the service artwork when set. */
  photo?: string;
  alt: string;
  tone: string;
  problem: string;
  solution: string;
  result: string;
  figure: string;
  figureLabel: string;
  delivered: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "training-institute-lms",
    client: "Training institute",
    title: "One portal for every course",
    filter: "systems",
    service: "lms-portals",
    alt: "Course player with a lesson list and progress bar",
    tone: "bg-marigold",
    problem: "Lessons were shared in chat groups, and the office tracked fees on paper.",
    solution: "A custom LMS with lessons, quizzes, online fees and automatic certificates.",
    result: "Student enrolment grew by 40% in the first two terms.",
    figure: "+40%",
    figureLabel: "enrolment",
    delivered: ["Course builder", "Online fees", "Quizzes and certificates", "Parent logins"],
  },
  {
    slug: "furniture-store",
    client: "Furniture store",
    title: "A showroom that sells overnight",
    filter: "web",
    service: "cms-websites",
    photo: "/images/sofa.jpg",
    alt: "Sofa from the store's online catalogue",
    tone: "bg-blush",
    problem: "Customers browsed online, then had to call to check prices and stock.",
    solution: "A Shopify store with live stock, delivery dates and a faster checkout.",
    result: "Online conversion doubled within three months of launch.",
    figure: "2x",
    figureLabel: "conversion",
    delivered: ["Shopify build", "Product photography guide", "Stock sync", "Search setup"],
  },
  {
    slug: "coffee-roaster-brand",
    client: "Coffee roaster",
    title: "From market stall to shop shelf",
    filter: "branding",
    service: "graphic-ui-ux-design",
    alt: "Poster, coffee bag and business card for a coffee roaster",
    tone: "bg-blush",
    problem: "Hand-written labels looked fine at the market and got lost in shops.",
    solution: "A new identity with bags, posters and cards that share the same shapes.",
    result: "Twelve new shops agreed to stock the range.",
    figure: "12",
    figureLabel: "new stockists",
    delivered: ["Logo", "Packaging", "Posters and cards", "Brand guide"],
  },
  {
    slug: "clinic-crm",
    client: "Clinic group",
    title: "Appointments without the phone queue",
    filter: "systems",
    service: "custom-crm",
    alt: "CRM board with patient requests moving between stages",
    tone: "bg-sky",
    problem: "Three branches kept separate records and booked every visit by phone.",
    solution: "A shared CRM with online booking, reminders and a record for each patient.",
    result: "Admin time fell by 35% across the three branches.",
    figure: "−35%",
    figureLabel: "admin time",
    delivered: ["Booking", "Patient records", "SMS reminders", "Staff roles"],
  },
  {
    slug: "tour-operator-cms",
    client: "Tour operator",
    title: "New trips online in minutes",
    filter: "web",
    service: "custom-cms",
    alt: "Content editor beside a live page preview",
    tone: "bg-mist",
    problem: "Each new trip took a developer two days to publish.",
    solution: "A custom CMS with trip templates, seasonal prices and enquiry forms.",
    result: "Website leads went up by 40%, and staff now publish trips themselves.",
    figure: "+40%",
    figureLabel: "leads",
    delivered: ["Custom CMS", "Trip templates", "Seasonal pricing", "Lead forms"],
  },
  {
    slug: "pottery-studio-identity",
    client: "Pottery studio",
    title: "An identity made by hand",
    filter: "branding",
    service: "logo-branding",
    photo: "/images/pottery.jpg",
    alt: "Hand-made pottery from the studio",
    tone: "bg-blush",
    problem: "The studio had three different logos and no agreed colours.",
    solution: "One mark, a clay palette and templates for classes and social posts.",
    result: "Weekend classes sold out three months in a row.",
    figure: "3",
    figureLabel: "sold-out months",
    delivered: ["Logo", "Colour and type", "Post templates", "Shop sign"],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const industries: {
  name: string;
  text: string;
  icon: LucideIcon;
  service: ServiceSlug;
  tone: string;
}[] = [
  { name: "E-commerce and retail", text: "Shopify, WooCommerce or a custom store.", icon: ShoppingCart, service: "cms-websites", tone: "bg-marigold" },
  { name: "Restaurants and cafes", text: "Online orders, menus and table booking.", icon: UtensilsCrossed, service: "cms-websites", tone: "bg-lilac" },
  { name: "Small businesses", text: "Bookings for salons, gyms and pet care.", icon: BriefcaseBusiness, service: "cms-websites", tone: "bg-sky" },
  { name: "Education", text: "Student portals and online courses.", icon: GraduationCap, service: "lms-portals", tone: "bg-blush" },
  { name: "Healthcare and clinics", text: "Patient records and appointments.", icon: HeartPulse, service: "custom-crm", tone: "bg-marigold" },
  { name: "Real estate", text: "Listings, buyer CRM and virtual tours.", icon: Building2, service: "custom-crm", tone: "bg-sky" },
  { name: "Logistics", text: "Tracking portals and fleet dashboards.", icon: Truck, service: "custom-cms", tone: "bg-blush" },
  { name: "SaaS and startups", text: "First versions, dashboards and clear UI.", icon: Rocket, service: "graphic-ui-ux-design", tone: "bg-marigold" },
  { name: "Travel and hospitality", text: "Booking engines and tour packages.", icon: Plane, service: "custom-cms", tone: "bg-lilac" },
  { name: "Legal and consulting", text: "Sites that build trust and bring leads.", icon: Scale, service: "seo-aeo-geo", tone: "bg-sky" },
];

export const rating = { value: "4.9", outOf: 5 };

export const reviews: {
  quote: string;
  name: string;
  role: string;
  project: string;
  caseStudy?: string;
  /** Turn on only for a review that can be checked on a public profile. */
  verified: boolean;
}[] = [
  {
    quote:
      "Within three months of launching our custom CMS, our leads had gone up and we were publishing new trips ourselves.",
    name: "Client name",
    role: "Marketing manager, tour operator",
    project: "Custom CMS",
    caseStudy: "tour-operator-cms",
    verified: false,
  },
  {
    quote: "The office stopped chasing fees on paper. Students pay, learn and get certificates in one place.",
    name: "Client name",
    role: "Director, training institute",
    project: "Custom LMS",
    caseStudy: "training-institute-lms",
    verified: false,
  },
  {
    quote: "All three branches finally see the same patient record. The phone rings far less.",
    name: "Client name",
    role: "Operations lead, clinic group",
    project: "Healthcare CRM",
    caseStudy: "clinic-crm",
    verified: false,
  },
];

export const tiers = [
  {
    name: "Starter CMS website",
    price: "$900",
    text: "For a new business, or a first proper website.",
    points: ["Up to 8 pages", "Works on every screen size", "Editor for text and photos", "Initial SEO setup"],
    cta: "Request a quote",
    call: false,
  },
  {
    name: "Custom CMS or e-commerce",
    price: "$3,500",
    text: "For teams whose content or products need their own workflow.",
    points: ["Custom design in Figma", "Workflows built for your team", "Payment and tool integrations", "Speed tuning", "SEO and answer-ready content"],
    cta: "Request a quote",
    call: false,
  },
  {
    name: "Custom CRM, LMS and AI",
    price: null,
    text: "For portals with several user roles and automation.",
    points: ["Multi-role portals", "Automation and AI assistants", "Data migration", "Dedicated sprints"],
    cta: "Book a scope call",
    call: true,
  },
];

export const retainers: { name: string; price: string; text: string; service: ServiceSlug }[] = [
  { name: "SEO, AEO and GEO", price: "$400", text: "Content, technical fixes and a monthly report.", service: "seo-aeo-geo" },
  { name: "Care and maintenance", price: "$120", text: "Updates, backups, monitoring and small edits.", service: "maintenance-hosting" },
];

export const reasons = [
  { title: "Full project ownership", text: "Code, designs, domains and logins are in your name." },
  { title: "On-time delivery", text: "Dates go in the written quote, and we plan backwards from them." },
  { title: "AI features built in", text: "Chatbots and automation where they save real work." },
  { title: "Launch-ready SEO", text: "Titles, speed, structure and content done before go-live." },
  { title: "Waterfall or Agile", text: "A fixed plan for small jobs, sprints for large ones." },
  { title: "Code that can grow", text: "Clean, documented and ready for the next feature." },
  { title: "Direct contact with the team", text: "You talk to the people doing the work." },
  { title: "Custom design in Figma", text: "Drawn for you. No bought templates." },
  { title: "Support after launch", text: "We monitor, fix and answer questions." },
  { title: "Transparent billing", text: "The quote lists everything. No hidden fees." },
];

export const faqs = [
  {
    q: "Do you use Waterfall or Agile for web development?",
    a: "Both. Small projects with a clear scope follow Waterfall, so the plan, price and dates are fixed at the start. Larger products such as a CRM or LMS run in Agile sprints, so you see working software every couple of weeks and can change priorities.",
  },
  {
    q: "Will I get full ownership and admin credentials after launch?",
    a: "Yes. The code, design files, domain and hosting accounts are handed over to you, along with every admin login. You can move to another developer at any time.",
  },
  {
    q: "Can you build a custom e-commerce CMS instead of Shopify or WordPress?",
    a: "Yes. Shopify or WordPress is usually quicker and cheaper for a standard shop. A custom CMS makes sense when your products, pricing or stock rules don't fit those platforms, and we will tell you which one suits your case.",
  },
  {
    q: "Do you include basic SEO and AI chatbot integration in web projects?",
    a: "Every website includes basic SEO: page titles, descriptions, sitemap, speed and structured data. An AI chatbot can be added to any project and is listed as its own line in the quote.",
  },
  {
    q: "How long does it take to build a custom CRM or LMS?",
    a: "A first working version usually takes 8 to 14 weeks. The time depends on the number of user roles, the integrations and how much data has to be moved. You get a dated plan with your quote.",
  },
];
