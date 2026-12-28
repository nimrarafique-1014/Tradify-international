export interface CourseDetail {
  id: string;
  slug: string;
  code: string;
  title: string;
  duration: string;
  mode: string;
  level: string;
  shortDesc: string;
  fullDesc: string;
  modules: string[];
  accent: string;
}

export const COURSES_DATA: CourseDetail[] = [
  {
    id: "01",
    slug: "web-engineering",
    code: "01",
    title: "Web Engineering",
    duration: "12 Weeks",
    mode: "On-Campus & Live",
    level: "Beginner to Job Ready",
    shortDesc:
      "Modern HTML, CSS, TypeScript, React, Next.js and real deployment workflows.",
    fullDesc:
      "Build production-grade websites and full-stack applications from scratch using the exact tools international agencies ship every day.",
    modules: [
      "HTML, CSS & Tailwind Layouts",
      "JavaScript & TypeScript Foundations",
      "React, Next.js & API Integration",
      "Live Portfolio & Deployment",
    ],
    accent: "from-[#1649b8] to-[#3f1a96]",
  },
  {
    id: "02",
    slug: "ui-ux-design",
    code: "02",
    title: "UI/UX Design",
    duration: "8 Weeks",
    mode: "On-Campus & Live",
    level: "Beginner to Pro",
    shortDesc:
      "Wireframes, Figma systems, responsive product interfaces and case studies.",
    fullDesc:
      "Learn how to think like a product designer — from user research and clean layout grids to interactive Figma prototypes ready for client handoff.",
    modules: [
      "Design Principles & Typography",
      "Wireframing & User Flows",
      "Figma Components & Auto Layout",
      "Client-Ready Case Studies",
    ],
    accent: "from-[#3f1a96] to-[#7a198d]",
  },
  {
    id: "03",
    slug: "ecommerce-shopify",
    code: "03",
    title: "Global E-Commerce",
    duration: "8 Weeks",
    mode: "On-Campus & Live",
    level: "Practical Track",
    shortDesc:
      "Launch and optimize Shopify stores built for international buyers.",
    fullDesc:
      "Master storefront setup, product architecture, conversion optimization and international store operations with hands-on store builds.",
    modules: [
      "Shopify Store Setup & Themes",
      "Product Pages & Conversion UX",
      "Payment & Shipping Structure",
      "Store Analytics & Scaling",
    ],
    accent: "from-[#7a198d] to-[#c9157f]",
  },
  {
    id: "04",
    slug: "digital-marketing-seo",
    code: "04",
    title: "Digital Marketing & SEO",
    duration: "10 Weeks",
    mode: "On-Campus & Live",
    level: "Career Track",
    shortDesc:
      "Technical SEO, Meta & Google ads, content planning and reporting.",
    fullDesc:
      "Develop real performance marketing skills — planning campaigns, improving search rankings and reporting measurable growth for global brands.",
    modules: [
      "Search Intent & On-Page SEO",
      "Technical SEO Fundamentals",
      "Meta & Google Ad Campaigns",
      "Analytics & Client Reporting",
    ],
    accent: "from-[#1649b8] to-[#7a198d]",
  },
  {
    id: "05",
    slug: "graphic-design",
    code: "05",
    title: "Graphic & Brand Design",
    duration: "8 Weeks",
    mode: "On-Campus & Live",
    level: "Creative Track",
    shortDesc:
      "Logos, brand identity systems, social creatives and packaging design.",
    fullDesc:
      "Train your visual eye with practical branding projects covering logos, color systems, print collateral and digital campaign creatives.",
    modules: [
      "Logo & Identity Construction",
      "Color Theory & Grid Discipline",
      "Social Media & Ad Creatives",
      "Brand Guidelines Presentation",
    ],
    accent: "from-[#5b1fa0] to-[#c9157f]",
  },
  {
    id: "06",
    slug: "trading-fundamentals",
    code: "06",
    title: "Trading Fundamentals",
    duration: "6 Weeks",
    mode: "On-Campus & Live",
    level: "Structured Track",
    shortDesc:
      "Market structure, risk discipline, analysis frameworks and execution basics.",
    fullDesc:
      "A disciplined, structured introduction to global market analysis, risk management and trading psychology taught by experienced practitioners.",
    modules: [
      "Market Structure Basics",
      "Technical & Chart Frameworks",
      "Risk & Capital Discipline",
      "Review & Journaling Practice",
    ],
    accent: "from-[#0f766e] to-[#1649b8]",
  },
];
