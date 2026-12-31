"use client";

import { PreloaderExperience } from "@/components/preloader/PreloaderExperience";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TeamPreviewSection } from "@/components/sections/TeamPreviewSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";
import { V2ServicesSection } from "@/components/v2/V2ServicesSection";
import { V2CoursesSection } from "@/components/v2/V2CoursesSection";
import { V2CeoSection } from "@/components/v2/V2CeoSection";
import { V2CommitmentSection } from "@/components/v2/V2CommitmentSection";
import { V2PartnersSection } from "@/components/v2/V2PartnersSection";
import { V2FaqSection } from "@/components/v2/V2FaqSection";

export function V2HomePage() {
  return (
    <PreloaderExperience>
      <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
        <V2Backdrop />
        <V2Navbar />
        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <V2ServicesSection />
          <V2CoursesSection />
          <V2CeoSection />
          <TeamPreviewSection />
          <V2CommitmentSection />
          <V2PartnersSection />
          <V2FaqSection />
          <TestimonialsSection />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </PreloaderExperience>
  );
}
