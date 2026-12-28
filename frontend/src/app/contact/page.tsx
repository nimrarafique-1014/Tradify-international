import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { ContactHub } from "@/components/sections/ContactHub";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Tradify International via phone, WhatsApp, email, social media channels, or subscribe for updates.",
};

export default function ContactPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />
      <main id="main-content" className="relative z-10">
        <ContactHub />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
