import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the Tradify International leadership, tech, design, marketing and trading teams.",
};

export default function TeamPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />
      <main id="main-content" className="relative z-10">
        <TeamShowcase variant="v2" />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
