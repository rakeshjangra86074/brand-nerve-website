import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/seo";
import { SERVICES, SITE_BRAND, WORK_ITEMS } from "@/lib/site-data";
import { getAllPosts } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getAllPosts();

  const lines: string[] = [
    `# ${SITE_BRAND.name}`,
    "",
    `> ${SITE_BRAND.positioning} based in ${SITE_BRAND.address}. ${SITE_BRAND.tagline}`,
    "",
    `- Website: ${absoluteUrl("/")}`,
    `- Services & Pricing: ${absoluteUrl("/services")}`,
    `- Portfolio: ${absoluteUrl("/work")}`,
    `- Blog & Insights: ${absoluteUrl("/blog")}`,
    `- About: ${absoluteUrl("/about")}`,
    `- Contact: ${absoluteUrl("/contact")}`,
    `- Email: ${SITE_BRAND.email}`,
    `- Phone: ${SITE_BRAND.phone}`,
    `- Service Area: ${SITE_BRAND.areaServed.join(", ")}`,
    "",
    "## Core Services & Starting INR Pricing",
    "",
    ...SERVICES.map(
      (s) =>
        `- **${s.title}** (${s.packageName}, starting at ${s.startingPrice}${
          s.priceSuffix ? ` ${s.priceSuffix}` : ""
        }): ${s.shortExplanation} [Details](${absoluteUrl(`/services#${s.slug}`)})`
    ),
    "",
    "## Selected Client Work",
    "",
    ...WORK_ITEMS.slice(0, 6).map(
      (w) =>
        `- **${w.client}** (${w.scopeLabel}): ${w.summary}${
          w.liveUrl ? ` — ${w.liveUrl}` : ""
        }`
    ),
  ];

  if (posts.length > 0) {
    lines.push("", "## Latest Blog Articles", "");
    for (const post of posts.slice(0, 20)) {
      lines.push(
        `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`
      );
    }
  }

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
