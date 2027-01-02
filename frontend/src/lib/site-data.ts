import { getSiteUrl } from "./env";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  accent: string;
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  duration: string;
  mode: string;
  summary: string;
  level: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  initials: string;
}

export const SITE_CONFIG = {
  name: "Tradify International",
  shortName: "TRADIFY",
  tagline: "Brands Built for Global Trade",
  description:
    "Tradify International is a global digital agency and career institute based in Faisalabad, Pakistan — engineering high-converting brand systems, web platforms, e-commerce growth, and industry-ready digital training.",
  url: getSiteUrl(),
  location: "Faisalabad, Pakistan · Serving Worldwide",
  address:
    "2nd Floor, Waheed Center, College Road, Kohinoor Rd, Kohinoor City, Kohinoor Town, Faisalabad, 38000",
  streetAddress:
    "2nd Floor, Waheed Center, College Road, Kohinoor Rd, Kohinoor City, Kohinoor Town",
  postalCode: "38000",
  officeHours: "Monday to Saturday, 10 AM to 6 PM",
  email: "tradifyinternational2@gmail.com",
  whatsappDisplay: "+92 321 8883447",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export const HERO_STATS = [
  { value: "Global", label: "Export & Agency Reach" },
  { value: "100%", label: "WhatsApp-First Onboarding" },
  { value: "6+", label: "Core Service Pillars" },
  { value: "Institute", label: "Practical Skill Tracks" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "brand-systems",
    number: "01",
    title: "Brand Strategy & Identity",
    summary:
      "Positioning, visual systems, packaging direction, and global brand guidelines engineered to compete in international markets.",
    deliverables: ["Identity Systems", "Art Direction", "Brand Guidelines"],
    accent: "from-[#1649B8] to-[#5B21B6]",
  },
  {
    id: "web-engineering",
    number: "02",
    title: "Web & Product Engineering",
    summary:
      "Fast, SEO-architected Next.js websites, custom web apps, and conversion-focused storefronts built for measurable global scale.",
    deliverables: ["Next.js Websites", "Custom Dashboards", "Technical SEO"],
    accent: "from-[#4A148C] to-[#9D174D]",
  },
  {
    id: "ecommerce-growth",
    number: "03",
    title: "E-Commerce & Conversion",
    summary:
      "High-velocity Shopify and headless commerce setups designed around buyer psychology, speed, and international checkout trust.",
    deliverables: ["Store Architecture", "CRO Audits", "Checkout Optimization"],
    accent: "from-[#7A198D] to-[#D60A7B]",
  },
  {
    id: "performance-marketing",
    number: "04",
    title: "Performance & Growth Marketing",
    summary:
      "Full-funnel acquisition across Meta, Google, and search — backed by clear attribution, creative testing, and revenue discipline.",
    deliverables: ["Paid Acquisition", "Funnel Strategy", "Content Engines"],
    accent: "from-[#1D4ED8] to-[#C9157F]",
  },
];

export const COURSES: CourseItem[] = [
  {
    id: "fullstack-web",
    code: "TRD-101",
    title: "Modern Web Engineering",
    duration: "12 Weeks",
    mode: "On-Campus & Live",
    summary:
      "Hands-on frontend and full-stack development covering TypeScript, React, Next.js, Tailwind CSS, APIs, and production deployment.",
    level: "Beginner → Job Ready",
  },
  {
    id: "ui-ux-design",
    code: "TRD-102",
    title: "UI/UX & Brand Systems",
    duration: "8 Weeks",
    mode: "On-Campus & Live",
    summary:
      "Design thinking, Figma systems, responsive layout craft, motion direction, and client-ready portfolio case studies.",
    level: "Beginner → Pro",
  },
  {
    id: "ecommerce-mastery",
    code: "TRD-103",
    title: "Global E-Commerce & Shopify",
    duration: "8 Weeks",
    mode: "On-Campus & Live",
    summary:
      "Launch, optimize, and scale international online stores with real product sourcing, CRO, and store operations workflows.",
    level: "Practical Track",
  },
  {
    id: "digital-growth",
    code: "TRD-104",
    title: "Performance Marketing & SEO",
    duration: "10 Weeks",
    mode: "On-Campus & Live",
    summary:
      "Technical SEO, content strategy, Meta/Google campaign management, and analytics reporting for international clients.",
    level: "Career Track",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Leadership & Strategy",
    role: "Managing Direction",
    specialty: "International Partnerships & Growth",
    initials: "TI",
  },
  {
    name: "Design & Brand Studio",
    role: "Creative Direction",
    specialty: "Identity Systems, UI/UX & Motion",
    initials: "DS",
  },
  {
    name: "Engineering Division",
    role: "Full-Stack Architecture",
    specialty: "Next.js, TypeScript, APIs & SEO",
    initials: "ED",
  },
  {
    name: "Institute Faculty",
    role: "Lead Mentors",
    specialty: "Project-Based Digital Training",
    initials: "IF",
  },
];
