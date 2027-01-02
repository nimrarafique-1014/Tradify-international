import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Barlow_Condensed, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Tradify International — Global Digital Agency & Institute",
    template: "%s | Tradify International",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Tradify International",
    "digital agency Pakistan",
    "global branding agency",
    "Next.js web development agency",
    "Shopify e-commerce agency",
    "digital marketing institute Faisalabad",
    "UI UX design courses Pakistan",
  ],
  authors: [{ name: "Tradify International" }],
  creator: "Tradify International",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Tradify International — Brands Built for Global Trade",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/tradify-logo.jpeg",
        width: 800,
        height: 800,
        alt: "Tradify International Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tradify International — Brands Built for Global Trade",
    description: SITE_CONFIG.description,
    images: ["/images/tradify-logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}/images/tradify-logo.jpeg`,
      description: SITE_CONFIG.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.streetAddress,
        addressLocality: "Faisalabad",
        postalCode: SITE_CONFIG.postalCode,
        addressCountry: "PK",
      },
      openingHours: "Mo-Sa 10:00-19:00",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_CONFIG.email,
      },
    },
    {
      "@type": "EducationalOrganization",
      name: `${SITE_CONFIG.name} Institute`,
      url: `${SITE_CONFIG.url}/courses`,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.streetAddress,
        addressLocality: "Faisalabad",
        postalCode: SITE_CONFIG.postalCode,
        addressCountry: "PK",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${barlowCondensed.variable} ${cormorant.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-[#0f0d15] antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#0f0d15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
