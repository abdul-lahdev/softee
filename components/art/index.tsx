import type { ServiceSlug } from "@/lib/services";
import { AdsArt } from "./ads-art";
import { AppArt } from "./app-art";
import { BrandArt } from "./brand-art";
import { CareArt } from "./care-art";
import { ChatArt } from "./chat-art";
import { CmsArt } from "./cms-art";
import { CrmArt } from "./crm-art";
import { GraphicArt } from "./graphic-art";
import { LmsArt } from "./lms-art";
import { MarketingArt } from "./marketing-art";
import { SocialArt } from "./social-art";
import { WebArt } from "./web-art";

const art: Record<ServiceSlug, React.ComponentType> = {
  "custom-cms": CmsArt,
  "cms-websites": WebArt,
  "custom-crm": CrmArt,
  "lms-portals": LmsArt,
  "logo-branding": BrandArt,
  "graphic-ui-ux-design": GraphicArt,
  "seo-aeo-geo": MarketingArt,
  "ai-chatbots": ChatArt,
  "app-development": AppArt,
  "social-media-posts": SocialArt,
  "digital-marketing": AdsArt,
  "maintenance-hosting": CareArt,
};

/** Animated artwork for a service. Fills the nearest positioned parent. */
export function ServiceArt({ slug }: { slug: ServiceSlug }) {
  const Art = art[slug];
  return <Art />;
}
