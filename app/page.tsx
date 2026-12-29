import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { ServicesPinned } from "@/components/home/services-pinned";
import { Statement } from "@/components/home/statement";
import { QuoteSection } from "@/components/quote-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ServicesPinned />
      <Process />
      <QuoteSection />
    </>
  );
}
