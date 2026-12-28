"use client";

import React, { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorksSlider } from "@/components/sections/WorksSlider";
import { PromiseSection } from "@/components/sections/PromiseSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HighlightedWorks } from "@/components/sections/HighlightedWorks";
import { DesignSubscriptionProcess } from "@/components/sections/DesignSubscriptionProcess";
import { ServiceComparison } from "@/components/sections/ServiceComparison";
import { WhyTeamsChooseUs } from "@/components/sections/WhyTeamsChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CallToActionSection } from "@/components/sections/CallToActionSection";
import { navItems } from "@/data/site-content";
import { EstimateDrawer } from "@/components/ui/EstimateDrawer";
import { CMSProvider, mergeCloudCMSData, useCMS } from "@/lib/cms-context";

function HomeContent() {
  const { cms } = useCMS();
  const [lang, setLang] = useState<"id" | "en">(cms.meta.defaultLanguage);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [estimatorTier, setEstimatorTier] = useState<string>("starter");

  const whatsappNumber = cms.meta.whatsappNumber;

  const handleOpenEstimator = (tier: string = "starter") => {
    setEstimatorTier(tier);
    setIsEstimatorOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#04060A] text-white selection:bg-[var(--theme-accent)] selection:text-neutral-950 relative overflow-x-clip flex flex-col">
      <Navbar
        navItems={navItems}
        currentLang={lang}
        onLangChange={setLang}
        whatsappNumber={whatsappNumber}
        onOpenEstimator={() => handleOpenEstimator("starter")}
      />

      <div className="w-full lg:h-[calc(90vh-84px)] lg:min-h-[540px] flex flex-col shrink-0">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-8 flex-1 flex flex-col justify-stretch py-2.5 sm:py-3.5 min-h-0">
          <HeroSection
            content={cms.heroCopy}
            lang={lang}
            whatsappNumber={whatsappNumber}
            onOpenEstimator={handleOpenEstimator}
          />
        </div>
      </div>

      <div className="relative z-20 pt-2 pb-16">
        <WorksSlider />
      </div>

      <PromiseSection lang={lang} />
      <ServicesSection lang={lang} />
      <HighlightedWorks lang={lang} whatsappNumber={whatsappNumber} />
      <DesignSubscriptionProcess lang={lang} whatsappNumber={whatsappNumber} />
      <ServiceComparison lang={lang} />
      <WhyTeamsChooseUs lang={lang} />
      <TestimonialsSection lang={lang} />
      <PricingSection
        lang={lang}
        whatsappNumber={whatsappNumber}
        onOpenEstimator={handleOpenEstimator}
      />
      <FAQSection lang={lang} whatsappNumber={whatsappNumber} />
      <BlogSection lang={lang} />
      <CallToActionSection lang={lang} whatsappNumber={whatsappNumber} />
      <Footer lang={lang} />

      <EstimateDrawer
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        whatsappNumber={whatsappNumber}
        defaultTier={estimatorTier}
        lang={lang}
      />
    </main>
  );
}

export function HomeClient({ cloudData }: { cloudData: Record<string, unknown> }) {
  const initialData = useMemo(() => mergeCloudCMSData(cloudData), [cloudData]);
  return (
    <CMSProvider initialData={initialData} disableClientFetch>
      <HomeContent />
    </CMSProvider>
  );
}
