import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { SITE_BRAND } from "@/lib/site-data";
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
    "Brands Nerve is a creative digital growth agency helping businesses grow online with website design, SEO, social media marketing, performance marketing, content writing, graphic design, video editing, and AI video production.",
  keywords: [
    "Brands Nerve",
    "Creative Digital Growth Agency",
    "Digital Marketing Agency",
    "Website Design Services",
    "SEO Services",
    "Social Media Marketing",
    "Performance Marketing",
    "Content Writing Services",
    "Graphic Design Services",
    "Video Editing Services",
    "AI Video Production",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_BRAND.name,
    title: "Brands Nerve | Creative Digital Growth Agency",
    description:
      "Clear thinking. Distinctive creative. Websites, SEO, social media, performance marketing, content writing, graphic design, video editing, and AI videos built to move your business forward.",
    url: SITE_BRAND.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Brands Nerve | Creative Digital Growth Agency",
    description:
      "Creative digital growth agency helping businesses improve online visibility and generate enquiries.",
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
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
