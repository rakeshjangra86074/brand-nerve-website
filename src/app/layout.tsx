import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteChrome } from "@/components/SiteChrome";
import { StructuredData } from "@/components/StructuredData";
import { SITE_BRAND } from "@/lib/site-data";
import { absoluteUrl } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BRAND.siteUrl),
  title: {
    default: "Brands Nerve | Creative Digital Growth Agency",
    template: "%s | Brands Nerve",
  },
  description:
    "Brands Nerve is a creative digital growth agency in Gurugram, India helping businesses grow online with website design, SEO, social media marketing, content writing, graphic design, video editing, and AI video production.",
  keywords: [
    "Brands Nerve",
    "Creative Digital Growth Agency",
    "Digital Marketing Agency Gurugram",
    "Website Design Services India",
    "SEO Services India",
    "Generative Engine Optimization",
    "Social Media Marketing",
    "Content Writing Services",
    "Graphic Design Services",
    "Video Editing Services",
    "AI Video Production",
  ],
  authors: [{ name: SITE_BRAND.name, url: absoluteUrl("/") }],
  creator: SITE_BRAND.name,
  publisher: SITE_BRAND.name,
  category: "Digital Marketing & Creative Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_BRAND.name,
    title: "Brands Nerve | Creative Digital Growth Agency",
    description:
      "Clear thinking. Distinctive creative. Websites, SEO, social media, content writing, graphic design, video editing, and AI videos built to move your business forward.",
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "Brands Nerve — Creative Digital Growth Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brands Nerve | Creative Digital Growth Agency",
    description:
      "Creative digital growth agency helping businesses improve online visibility and generate enquiries.",
    images: [absoluteUrl("/opengraph-image")],
  },
  icons: {
    icon: "/images/favicon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-[var(--bn-bg)] text-[var(--bn-text)] antialiased">
        <StructuredData />
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
