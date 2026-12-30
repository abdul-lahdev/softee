import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";
import "./globals.css";

const display = Funnel_Display({ variable: "--font-funnel-display", subsets: ["latin"] });
const sans = Funnel_Sans({ variable: "--font-funnel-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: {
    default: `${site.name} | Custom websites, CMS, CRM and LMS`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Keeps dummy content out of search results. See lib/site.ts.
  robots: site.placeholder ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#content"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-pine px-5 py-3 text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <div id="content">
            <main>{children}</main>
            <Footer />
            <BackToTop />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
