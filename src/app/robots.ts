import type { MetadataRoute } from "next";
import { SITE_BRAND } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE_BRAND.siteUrl}/sitemap.xml`,
    host: SITE_BRAND.siteUrl,
  };
}
