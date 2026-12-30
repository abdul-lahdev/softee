import {
  Bot,
  Database,
  GraduationCap,
  Images,
  LayoutTemplate,
  Megaphone,
  PenTool,
  Search,
  Shapes,
  ShieldCheck,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ServiceSlug =
  | "custom-cms"
  | "cms-websites"
  | "custom-crm"
  | "lms-portals"
  | "logo-branding"
  | "graphic-ui-ux-design"
  | "seo-aeo-geo"
  | "digital-marketing"
  | "social-media-posts"
  | "app-development"
  | "maintenance-hosting"
  | "ai-chatbots";

export type Service = {
  slug: ServiceSlug;
  name: string;
  icon: LucideIcon;
  /** Core services lead the site. Extras are add-ons. */
  group: "core" | "extra";
  /** Which header menu lists it. */
  menu: "web" | "design" | "growth";
  /** A few words, used in the menus. */
  short: string;
  /** One sentence, used on the home page. */
  line: string;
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
    slug: "custom-cms",
    name: "Custom CMS development",
    icon: Database,
    group: "core",
    menu: "web",
    short: "An editor built around your content",
    line: "A content system built around how your team works, with room to grow.",
    headline: "A CMS shaped around your content",
    intro:
      "We build the website and the editor behind it together. Your staff see only the fields they need, and the system grows when your content does.",
    includes: [
      { title: "Content planning", text: "Every page type and field mapped out with the people who will use them." },
      { title: "Custom editor", text: "Clear forms, previews and drafts for your own kinds of content." },
      { title: "Roles and approvals", text: "Writers write, managers approve, and nobody breaks the layout." },
      { title: "Online store", text: "Products, stock and orders in the same system when you sell online." },
      { title: "Connections", text: "Links to the payment, email and stock tools you already use." },
      { title: "Data migration", text: "Your existing pages and images moved across and checked." },
    ],
    goodFit: [
      "Your current CMS fights you on every update",
      "Several people publish and need different permissions",
      "Your products or listings don't fit a standard template",
    ],
    photo: "/images/studio.jpg",
    tone: "bg-sky",
  },
  {
    slug: "cms-websites",
    name: "Standard CMS websites",
    icon: LayoutTemplate,
    group: "core",
    menu: "web",
    short: "WordPress, Shopify and Webflow",
    line: "WordPress, Shopify and Webflow sites, set up properly and easy to edit.",
    headline: "WordPress, Shopify and Webflow, set up properly",
    intro:
      "When a proven platform does the job, we use it. You get a custom design on top of it and an editor your staff can use without calling us.",
    includes: [
      { title: "Platform advice", text: "We compare the options for your case, including the monthly costs." },
      { title: "Page design", text: "Layouts for phone, tablet and desktop, approved by you before the build." },
      { title: "Store setup", text: "Products, cart, checkout and order emails on Shopify or WooCommerce." },
      { title: "Search setup", text: "Page titles, descriptions, sitemap and redirects from your old site." },
      { title: "Hosting and domain", text: "We connect the domain, set up hosting and switch on HTTPS." },
      { title: "Handover", text: "A walkthrough of the editor, plus every login in your name." },
    ],
    goodFit: [
      "Your site is slow or looks broken on phones",
      "You want to start taking orders online",
      "Every small text change means emailing a developer",
    ],
    photo: "/images/sofa.jpg",
    tone: "bg-mist",
  },
  {
    slug: "custom-crm",
    name: "Custom CRM systems",
    icon: Users,
    group: "core",
    menu: "web",
    short: "Leads, sales and client records",
    line: "Leads, sales and client records in one place, following your own steps.",
    headline: "A CRM that follows your sales process",
    intro:
      "We build the pipeline, records and reminders around the way you already sell. Your team stops copying details between chats and spreadsheets.",
    includes: [
      { title: "Sales pipeline", text: "Stages named the way your team names them." },
      { title: "Client records", text: "Calls, files, quotes and notes on a single page." },
      { title: "Reminders", text: "Follow-ups that reach the right person on the right day." },
      { title: "Roles", text: "Each team sees the clients and numbers meant for them." },
      { title: "Reports", text: "Open deals, won deals and response times." },
      { title: "Import", text: "Spreadsheets and old CRM data cleaned and brought in." },
    ],
    goodFit: [
      "Leads arrive by phone, chat and email, and some get lost",
      "Your client list lives in a spreadsheet",
      "You pay for a large CRM and use a small part of it",
    ],
    photo: "/images/coffee-hands.jpg",
    tone: "bg-lilac",
  },
  {
    slug: "lms-portals",
    name: "LMS portals",
    icon: GraduationCap,
    group: "core",
    menu: "web",
    short: "Online courses for institutes",
    line: "Online learning for institutes: courses, quizzes, fees and certificates.",
    headline: "Learning portals students come back to",
    intro:
      "Lessons, quizzes, fees and certificates in one portal under your own name. Teachers upload, students learn, and the office sees who is falling behind.",
    includes: [
      { title: "Course builder", text: "Video, reading and files arranged into lessons." },
      { title: "Quizzes and grading", text: "Automatic marking, with written answers sent to a teacher." },
      { title: "Student progress", text: "Lessons finished, scores and attendance." },
      { title: "Fees and enrolment", text: "Online payment, instalments and seat limits." },
      { title: "Certificates", text: "Issued on completion, in your design." },
      { title: "Live classes", text: "Zoom or Google Meet sessions inside the timetable." },
    ],
    goodFit: [
      "You teach through chat groups and shared folders",
      "Enrolment and fees are still handled by hand",
      "You want to sell courses beyond your own city",
    ],
    photo: "/images/lamp.jpg",
    tone: "bg-marigold",
  },
  {
    slug: "logo-branding",
    name: "Logo and brand identity",
    icon: Shapes,
    group: "core",
    menu: "design",
    short: "Logos, colours and brand guidelines",
    line: "A logo, colours and type, with clear rules for using them everywhere.",
    headline: "A brand people recognise the second time",
    intro:
      "We design the logo and everything around it: colours, type and the way they sit together. A short guide keeps it consistent when others use it.",
    includes: [
      { title: "Logo design", text: "Several directions, refined to one." },
      { title: "Colour and type", text: "A palette and fonts that work on screen and in print." },
      { title: "Brand guide", text: "The rules on a few clear pages." },
      { title: "Stationery", text: "Business cards, letterheads and email signatures." },
      { title: "Social kit", text: "Profile pictures, covers and post templates." },
      { title: "Every file format", text: "Vector, web and print files, sorted and named." },
    ],
    goodFit: [
      "You are opening something new and need a name on the door",
      "Your logo only exists as a blurry JPEG",
      "Your website, posts and signs look like three companies",
    ],
    photo: "/images/pottery.jpg",
    tone: "bg-sky",
  },
  {
    slug: "graphic-ui-ux-design",
    name: "Graphic and UI/UX design",
    icon: PenTool,
    group: "core",
    menu: "design",
    short: "Packaging, print and Figma screens",
    line: "Packaging, print and app screens, all designed by the same people.",
    headline: "Packaging, print and screens that belong together",
    intro:
      "We design the pieces people hold and the screens they tap. Interfaces are clickable in Figma before any code is written, and print files arrive ready for the press.",
    includes: [
      { title: "Wireframes", text: "The structure of each screen agreed before the styling starts." },
      { title: "Figma prototypes", text: "Clickable screens you can test on your phone." },
      { title: "Design system", text: "Buttons, forms and colours your developers can reuse." },
      { title: "Packaging", text: "Boxes, labels and bags, set up to your printer's spec." },
      { title: "Print", text: "Brochures, menus, flyers and banners." },
      { title: "Presentations", text: "Pitch decks and company profiles in editable files." },
    ],
    goodFit: [
      "You have an app idea and need to see it before you build it",
      "Your packaging gets lost next to the competition",
      "People ask for help using a screen that should be obvious",
    ],
    photo: "/images/cups.jpg",
    tone: "bg-blush",
  },
  {
    slug: "seo-aeo-geo",
    name: "SEO, AEO and GEO",
    icon: Search,
    group: "extra",
    menu: "growth",
    short: "Found on Google and in AI answers",
    line: "Pages that Google can rank and AI assistants can quote.",
    headline: "Get found on Google and in AI answers",
    intro:
      "SEO helps you rank in search. AEO and GEO help assistants such as ChatGPT and Google's AI Overviews find, understand and quote your pages. We work on all three together.",
    includes: [
      { title: "Technical fixes", text: "Speed, indexing, broken links and page structure." },
      { title: "Search content", text: "Pages written for the questions your customers ask." },
      { title: "Answer blocks", text: "Short, direct answers that search and AI tools can lift." },
      { title: "Structured data", text: "Schema markup that says who you are and what you sell." },
      { title: "Local listings", text: "Google Business Profile, maps and directories." },
      { title: "Monthly report", text: "What moved, what did not and what comes next." },
    ],
    goodFit: [
      "Your site is live but the phone is quiet",
      "Competitors show up above you in local search",
      "AI assistants recommend others in your field and leave you out",
    ],
    photo: "/images/lattes.jpg",
    tone: "bg-marigold",
  },
  {
    slug: "ai-chatbots",
    name: "AI automation and chatbots",
    icon: Bot,
    group: "extra",
    menu: "growth",
    short: "Assistants that answer and book",
    line: "Assistants that answer questions, book visits and pass on the rest.",
    headline: "Chatbots that know when to fetch a person",
    intro:
      "We train an assistant on your own pages and documents, connect it to your calendar or CRM, and set the point where a human takes over.",
    includes: [
      { title: "Website chatbot", text: "Answers drawn from your own content." },
      { title: "WhatsApp assistant", text: "The same answers where your customers already write." },
      { title: "Booking", text: "Appointments placed straight into your calendar." },
      { title: "Lead capture", text: "Names, needs and contact details sent to your CRM." },
      { title: "Office automation", text: "Invoices, emails and data entry that run on their own." },
      { title: "Human handover", text: "Clear rules for when your staff step in." },
    ],
    goodFit: [
      "Your team answers the same ten questions every day",
      "Messages arrive at night and wait until morning",
      "Someone copies data between two systems by hand",
    ],
    photo: "/images/coffee-hands.jpg",
    tone: "bg-lilac",
  },
  {
    slug: "app-development",
    name: "Mobile app development",
    icon: Smartphone,
    group: "extra",
    menu: "web",
    short: "iPhone and Android apps",
    line: "iPhone and Android apps, with the server and admin panel behind them.",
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
    tone: "bg-sky",
  },
  {
    slug: "social-media-posts",
    name: "Social media and post design",
    icon: Images,
    group: "extra",
    menu: "design",
    short: "Monthly posts, stories and reels",
    line: "A month of posts, stories and reels, designed before it starts.",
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
    photo: "/images/beans.jpg",
    tone: "bg-mist",
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing and PPC ads",
    icon: Megaphone,
    group: "extra",
    menu: "growth",
    short: "Google and Meta campaigns",
    line: "Google and Meta campaigns, with a budget cap that you set.",
    headline: "Ads you can trace back to a sale",
    intro:
      "We run your Google and Meta campaigns and write the emails that follow. Reports are in plain language: what we spent, what it brought in, what changes next.",
    includes: [
      { title: "Google Ads", text: "Search and shopping campaigns, with the budget cap set by you." },
      { title: "Meta ads", text: "Facebook and Instagram campaigns with artwork from our own designers." },
      { title: "Landing pages", text: "A page built for the ad, so clicks land somewhere useful." },
      { title: "Email campaigns", text: "Welcome, reminder and offer emails that match your brand." },
      { title: "Retargeting", text: "A second look for people who visited and left." },
      { title: "Tracking and reports", text: "Calls, forms and sales tracked and explained." },
    ],
    goodFit: [
      "You pay for ads and can't tell which ones work",
      "You are launching something and need people to see it soon",
      "Clicks are coming in but enquiries are not",
    ],
    photo: "/images/armchair.jpg",
    tone: "bg-blush",
  },
  {
    slug: "maintenance-hosting",
    name: "Maintenance, hosting and security",
    icon: ShieldCheck,
    group: "extra",
    menu: "web",
    short: "Updates, backups and monitoring",
    line: "Updates, backups and monitoring, so small faults stay small.",
    headline: "Someone keeping an eye on your site",
    intro:
      "We host the site, apply updates, take backups and watch for faults. When something breaks, you write to us and not to a call centre.",
    includes: [
      { title: "Hosting", text: "Set up, sized and paid for in your name or ours." },
      { title: "Updates", text: "Platform and plugin updates tested before they go live." },
      { title: "Backups", text: "Daily copies, with restores that we practise." },
      { title: "Monitoring", text: "Alerts when the site is slow or unreachable." },
      { title: "Security", text: "Certificates, firewall rules and malware checks." },
      { title: "Small changes", text: "A set number of edits each month." },
    ],
    goodFit: [
      "The person who built your site has disappeared",
      "Nobody knows when the last backup was made",
      "Your site has been hacked or gone down before",
    ],
    photo: "/images/stool.jpg",
    tone: "bg-mist",
  },
];

export const coreServices = services.filter((s) => s.group === "core");
export const extraServices = services.filter((s) => s.group === "extra");

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);

/** Choices in both quote forms. The server only accepts names from this list. */
export const quoteOptions = [
  "Custom website",
  "CMS",
  "CRM",
  "LMS",
  "Design",
  "Marketing",
  "Mobile app",
  "AI chatbot",
  "Something else",
];
