import { ContactSection } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { HeroSection } from "@/components/site/hero";
import { IndustriesSection } from "@/components/site/industries";
import { PartnersSection } from "@/components/site/partners";
import { SolutionsSection } from "@/components/site/solutions";
import { StatsBar } from "@/components/site/stats-bar";
import { StoriesSection } from "@/components/site/stories";
import { TestimonialsSection } from "@/components/site/testimonials";
import { VendorsSection } from "@/components/site/vendors";
import { WhatWeDoSection } from "@/components/site/what-we-do";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsBar />
        <WhatWeDoSection />
        <SolutionsSection />
        <IndustriesSection />
        <VendorsSection />
        <StoriesSection />
        <TestimonialsSection />
        <ContactSection />
        <PartnersSection />
      </main>
      <SiteFooter />
    </>
  );
}
