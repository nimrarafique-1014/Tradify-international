export interface CourseDetail {
  id: string;
  slug: string;
  code: string;
  title: string;
  imageUrl: string;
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
    slug: "digital-marketing-with-ai",
    code: "01",
    title: "Digital Marketing with AI",
    imageUrl: "/images/courses/digital-marketing-with-ai.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Social media marketing, content creation, SEO, paid ads and AI campaign workflows.",
    fullDesc:
      "Build practical digital marketing skills and learn how to use AI tools to plan, create, and improve campaigns. This course introduces key areas such as social media marketing, content creation, audience research, SEO, email marketing, paid advertising, and performance analysis. You will explore how AI can support idea generation, copywriting, creative production, and marketing workflows while learning to make informed, data-driven decisions.",
    modules: [
      "Social Media & Content Creation",
      "Audience Research & SEO",
      "Email & Paid Advertising",
      "AI Copywriting & Performance Analysis",
    ],
    accent: "from-[#1649b8] to-[#5b1fa0]",
  },
  {
    id: "02",
    slug: "shopify",
    code: "02",
    title: "Shopify",
    imageUrl: "/images/courses/shopify.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Store setup, theme customization, product sourcing, apps and conversion growth.",
    fullDesc:
      "Learn how to build and manage an online store using Shopify. This course covers store setup, theme customization, product sourcing and listing, collections, payment and shipping settings, essential apps, and order management. You will also explore store promotion, customer experience, and the basics of optimizing a Shopify store for sales and long-term growth.",
    modules: [
      "Store Setup & Theme Customization",
      "Product Sourcing, Listings & Collections",
      "Payments, Shipping & Essential Apps",
      "Promotion & Sales Optimization",
    ],
    accent: "from-[#5b1fa0] to-[#c9157f]",
  },
  {
    id: "03",
    slug: "generative-ai",
    code: "03",
    title: "Generative AI",
    imageUrl: "/images/courses/generative-ai.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Prompt engineering, AI writing, research, image creation and repeatable workflows.",
    fullDesc:
      "Discover how generative AI works and how to use it to create useful digital content. Learn the fundamentals of prompting and work with AI tools for writing, research, images, presentations, brainstorming, and productivity. The course focuses on practical applications, responsible use, and building repeatable workflows that can support study, business, and creative projects.",
    modules: [
      "Prompting Fundamentals",
      "AI Writing, Research & Brainstorming",
      "Images, Presentations & Productivity",
      "Repeatable Business Workflows",
    ],
    accent: "from-[#1649b8] to-[#7a198d]",
  },
  {
    id: "04",
    slug: "amazon",
    code: "04",
    title: "Amazon",
    imageUrl: "/images/courses/amazon.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Product research, listings, pricing, sourcing and Amazon store operations.",
    fullDesc:
      "Understand how to work with the Amazon marketplace and its e-commerce opportunities. This course introduces product and market research, product listing fundamentals, account and marketplace concepts, pricing, sourcing considerations, order and customer-service workflows, and performance basics. You will learn how to evaluate opportunities and understand the processes involved in operating an Amazon-focused online business.",
    modules: [
      "Product & Market Research",
      "Listings, Pricing & Sourcing",
      "Account & Marketplace Concepts",
      "Orders, Support & Performance Basics",
    ],
    accent: "from-[#3f1a96] to-[#c9157f]",
  },
  {
    id: "05",
    slug: "ebay",
    code: "05",
    title: "eBay",
    imageUrl: "/images/courses/ebay.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Marketplace research, sourcing, listing quality, shipping and seller workflow.",
    fullDesc:
      "Learn the fundamentals of selling on eBay, from understanding the marketplace to creating effective product listings. Topics include product research, sourcing considerations, listing titles and descriptions, pricing, shipping, order handling, customer communication, and seller performance. The course helps you understand the day-to-day workflow of an eBay store and how to improve the quality of your listings.",
    modules: [
      "Product Research & Sourcing",
      "Titles, Descriptions & Pricing",
      "Shipping & Order Handling",
      "Customer Communication & Seller Quality",
    ],
    accent: "from-[#7a198d] to-[#1649b8]",
  },
  {
    id: "06",
    slug: "etsy",
    code: "06",
    title: "Etsy",
    imageUrl: "/images/courses/etsy.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Niche research, shop setup, photos, keywords, tags and order management.",
    fullDesc:
      "Explore how to set up and manage a shop on Etsy, a marketplace known for handmade, vintage, and creative products. Learn about product and niche research, shop setup, listing photos and descriptions, keywords and tags, pricing, customer service, and order management. You will develop a clearer understanding of how to present products and build a consistent Etsy shop experience.",
    modules: [
      "Product & Niche Research",
      "Shop Setup & Listing Presentation",
      "Keywords, Tags & Pricing",
      "Customer Service & Order Management",
    ],
    accent: "from-[#c9157f] to-[#5b1fa0]",
  },
  {
    id: "07",
    slug: "forex-trading",
    code: "07",
    title: "Forex Trading",
    imageUrl: "/images/courses/forex-trading.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Currency pairs, pips, spreads, chart reading, analysis and risk management.",
    fullDesc:
      "Learn the foundations of the foreign exchange market and how currency trading works. This course introduces currency pairs, pips, spreads, market sessions, chart reading, technical and fundamental analysis, trading plans, and risk management. The focus is on building knowledge and disciplined decision-making through practice. Trading involves significant risk, and the course does not promise profits or guaranteed returns.",
    modules: [
      "Currency Pairs, Pips & Market Sessions",
      "Chart Reading & Technical Analysis",
      "Fundamental Analysis & Trading Plans",
      "Risk Management & Practice Discipline",
    ],
    accent: "from-[#0f766e] to-[#1649b8]",
  },
  {
    id: "08",
    slug: "office-management",
    code: "08",
    title: "Office Management",
    imageUrl: "/images/courses/office-management.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Records, email scheduling, documents, spreadsheets, presentations and admin skills.",
    fullDesc:
      "Develop practical office and administrative skills for a modern workplace. Learn how to organize files and records, manage emails and schedules, prepare professional documents, work with spreadsheets and presentations, communicate effectively, and handle routine office tasks. The course emphasizes hands-on practice with common computer applications, workplace organization, and professional productivity.",
    modules: [
      "Files, Records & Scheduling",
      "Professional Documents & Spreadsheets",
      "Presentations & Communication",
      "Workplace Productivity & Routine Ops",
    ],
    accent: "from-[#1e3a8a] to-[#5b1fa0]",
  },
  {
    id: "09",
    slug: "youtube-ai-automation",
    code: "09",
    title: "YouTube AI Automation",
    imageUrl: "/images/courses/youtube-ai-automation.jpg",
    duration: "Practical Track",
    mode: "On-Campus & Live",
    level: "All Levels",
    shortDesc:
      "Niche research, scripting, voice/visual production, editing and channel growth.",
    fullDesc:
      "Learn how to plan and manage a YouTube content workflow with the support of AI tools. Explore niche and topic research, video ideas, scripting, voice and visual production options, editing workflows, thumbnails, titles, descriptions, and channel optimization. The course also covers content planning and workflow efficiency, while highlighting originality, platform policies, and responsible use of AI-generated material.",
    modules: [
      "Niche Research, Ideas & Scripting",
      "Voice, Visual & Editing Workflows",
      "Thumbnails, Titles & Channel SEO",
      "Content Planning & Platform Policies",
    ],
    accent: "from-[#be185d] to-[#1649b8]",
  },
];
