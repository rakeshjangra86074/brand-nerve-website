import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, Tag } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { BlogStudioBar } from "@/components/BlogStudioBar";
import { JsonLd } from "@/components/StructuredData";
import { isSanityConfigured } from "@/sanity/env";
import { getAllCategories, getAllPosts } from "@/sanity/lib/queries";
import { getSanityImageUrl } from "@/sanity/lib/image";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  createPageMetadata,
} from "@/lib/seo";
import { SITE_BRAND } from "@/lib/site-data";

export const dynamic = "force-dynamic";

const BLOG_DESCRIPTION =
  "Actionable guides on technical SEO, Generative Engine Optimization (GEO), Next.js web design, social media marketing, and AI video production from Brands Nerve.";

export const metadata: Metadata = createPageMetadata({
  title: "Blog & Digital Growth Insights — SEO, GEO, Web & Video",
  description: BLOG_DESCRIPTION,
  path: "/blog",
  keywords: [
    "Brands Nerve Blog",
    "SEO Guides India",
    "GEO Generative Engine Optimization",
    "Website Design Insights",
    "Social Media Marketing Tips",
    "AI Video Production Guide",
  ],
});

function formatDate(dateString?: string) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface BlogPageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category, q } = await searchParams;
  const [posts, categories] = await Promise.all([
    getAllPosts({ categorySlug: category, searchQuery: q }),
    getAllCategories(),
  ]);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: `${SITE_BRAND.name} Blog & Digital Growth Insights`,
    description: BLOG_DESCRIPTION,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${absoluteUrl("/")}#organization`,
    },
    blogPost: posts.slice(0, 12).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post._updatedAt || post.publishedAt,
      ...(post.author?.name
        ? {
            author: {
              "@type": "Person",
              name: post.author.name,
            },
          }
        : {}),
    })),
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={blogSchema} />

      <PageHero
        title="Insights built for search & AI visibility."
        breadcrumb="Blog"
        eyebrow="Brands Nerve · Editorial & Insights"
        subtitle="Practical playbooks on website design, technical SEO, Generative Engine Optimization (GEO), social media, and video production—server-rendered directly from Sanity CMS."
        bannerImage="/images/background/services-hero-banner.jpg?v=2"
      />

      <section className="relative bg-[var(--bn-bg)] py-14 transition-colors duration-300 sm:py-20">
        <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* Integrated Sanity Studio CMS Control Bar */}
          <BlogStudioBar isConfigured={isSanityConfigured} />

          {/* Search & Category Filter Row */}
          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/blog"
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  !category
                    ? "border-[var(--bn-gold)] bg-[var(--bn-gold)] text-[#0A0A0A]"
                    : "border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text-secondary)] hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                }`}
              >
                All Articles
              </Link>
              {categories.map((cat) => {
                const active = category === cat.slug;
                return (
                  <Link
                    key={cat._id}
                    href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[var(--bn-gold)] bg-[var(--bn-gold)] text-[#0A0A0A]"
                        : "border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text-secondary)] hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                    }`}
                  >
                    {cat.title}
                  </Link>
                );
              })}
            </div>

            <form
              action="/blog"
              method="GET"
              className="relative w-full max-w-sm"
              role="search"
              aria-label="Search blog posts"
            >
              {category && (
                <input type="hidden" name="category" value={category} />
              )}
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--bn-subtle)]"
                aria-hidden="true"
              />
              <input
                type="search"
                name="q"
                defaultValue={q || ""}
                placeholder="Search SEO, GEO, websites..."
                className="w-full rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] py-2.5 pr-4 pl-10 text-sm text-[var(--bn-text)] placeholder:text-[var(--bn-subtle)] focus:border-[var(--bn-gold)] focus:outline-none"
              />
            </form>
          </div>

          {/* Posts Grid */}
          {posts.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-10 text-center sm:p-16">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                {isSanityConfigured ? "No Matching Posts" : "Sanity CMS Ready"}
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[var(--bn-text)] sm:text-3xl">
                {q || category
                  ? "No articles matched your filter."
                  : "Publish your first article in Sanity Studio."}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-[var(--bn-text-secondary)]">
                {q || category
                  ? "Try clearing your search filter or browse all published Brands Nerve articles."
                  : "Use the inline Sanity Studio toolbar above or open /studio to create and publish SEO & GEO optimized blog posts."}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {(q || category) && (
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] px-6 py-3 text-sm font-semibold text-[var(--bn-text)] hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                  >
                    View All Articles
                  </Link>
                )}
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--bn-gold)] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-opacity hover:opacity-90"
                >
                  Open Sanity Studio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const coverUrl = getSanityImageUrl(post.mainImage, 900);
                return (
                  <article
                    key={post._id}
                    style={{ boxShadow: "var(--bn-card-shadow)" }}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--bn-surface)]"
                    >
                      {coverUrl ? (
                        <img
                          src={coverUrl}
                          alt={post.mainImage?.alt || post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_75%_25%,rgba(212,175,55,0.22),transparent_60%)] p-6">
                          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--bn-gold)]">
                            Brands Nerve Insights
                          </span>
                        </div>
                      )}
                      {post.featured && (
                        <span className="absolute top-4 left-4 rounded-full bg-[#0A0A0A]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4DC8B] backdrop-blur-sm">
                          Featured
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      {post.categories && post.categories.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {post.categories.map((cat) => (
                            <span
                              key={cat._id}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--bn-gold)]"
                            >
                              <Tag className="h-3 w-3" aria-hidden="true" />
                              {cat.title}
                            </span>
                          ))}
                        </div>
                      )}

                      <h2 className="text-xl font-bold leading-snug text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--bn-text-secondary)]">
                        {post.excerpt}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--bn-border)] pt-4 text-xs text-[var(--bn-subtle)]">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[var(--bn-gold)]" aria-hidden="true" />
                            <time dateTime={post.publishedAt}>
                              {formatDate(post.publishedAt)}
                            </time>
                          </span>
                          {post.readTime && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[var(--bn-gold)]" aria-hidden="true" />
                              {post.readTime} min read
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[var(--bn-gold)] transition-transform group-hover:translate-x-0.5"
                        >
                          Read
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ContactCtaSection
        eyebrow="Need Growth Support?"
        heading="Want us to apply these SEO & GEO strategies to your brand?"
        body="From technical Next.js websites and on-page SEO to social media and AI video production, let’s scope a practical growth plan."
        buttonLabel="Let’s Talk Strategy"
        smallLine="Clear thinking. Distinctive creative. Digital built to move you forward."
        surface="surface"
      />
    </>
  );
}
