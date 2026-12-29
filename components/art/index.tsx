import type { ServiceSlug } from "@/lib/services";
import { AppArt } from "./app-art";
import { GraphicArt } from "./graphic-art";
import { MarketingArt } from "./marketing-art";
import { SocialArt } from "./social-art";
import { WebArt } from "./web-art";

const art: Record<ServiceSlug, React.ComponentType> = {
  "website-development": WebArt,
  "app-development": AppArt,
  "digital-marketing": MarketingArt,
  "social-media-posts": SocialArt,
  "graphic-design": GraphicArt,
};

/** Animated artwork for a service. Fills the nearest positioned parent. */
export function ServiceArt({ slug }: { slug: ServiceSlug }) {
  const Art = art[slug];
  return <Art />;
}
