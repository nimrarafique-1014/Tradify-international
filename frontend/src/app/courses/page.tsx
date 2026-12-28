import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { CoursesCatalog } from "@/components/sections/CoursesCatalog";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore practical career courses and register directly at Tradify International Institute.",
};

export default function CoursesPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />
      <main id="main-content" className="relative z-10">
        <CoursesCatalog variant="v2" />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
