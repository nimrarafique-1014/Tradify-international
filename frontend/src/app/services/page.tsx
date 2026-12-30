import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ServicesCatalog } from "@/components/sections/ServicesCatalog";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Tradify International services: Branding, Content Creation & Video Production, Social Media Marketing & Paid Ads, Shopify Store Designing, and Custom Website Design, Web Apps & CRMs.",
};

export default function ServicesPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />
      <main id="main-content" className="relative z-10 pb-8 lg:pb-12">
        <section className="v2-page-hero px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8">
          <div className="relative z-10 mx-auto max-w-[1160px] text-center">
            <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.05] font-bold tracking-[-0.04em] text-[#111114]">
              Our <span className="tradify-word-gradient">Services</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[540px] text-[14px] leading-relaxed text-[#5e596a] sm:text-[16px]">
              Branding, content creation, social media &amp; paid ads, Shopify
              stores, and custom websites, web apps &amp; CRMs.
            </p>
          </div>
        </section>

        <ServicesCatalog />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
