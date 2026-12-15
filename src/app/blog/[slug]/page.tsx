import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  RefreshCw,
  Tag,
  User,
} from "lucide-react";
import { BlogStudioBar } from "@/components/BlogStudioBar";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import {
  extractHeadings,
  PortableTextContent,
} from "@/components/PortableTextContent";
import { JsonLd } from "@/components/StructuredData";
import { isSanityConfigured } from "@/sanity/env";
import { getSanityImageUrl } from "@/sanity/lib/image";
import { getPostBySlug, getRelatedPosts } from "@/sanity/lib/queries";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  createPageMetadata,
} from "@/lib/seo";
import { SITE_BRAND } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(dateString?: string) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested Brands Nerve blog article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  const coverImage = getSanityImageUrl(post.mainImage, 1200) || undefined;
  const keywords = [
    ...(post.seo?.focusKeyword ? [post.seo.focusKeyword] : []),
    ...(post.seo?.keywords || []),
    ...(post.categories?.map((c) => c.title) || []),
  ];

  return createPageMetadata({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    keywords,
    ogImage: coverImage,
    ogImageAlt: post.mainImage?.alt || post.title,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post._updatedAt || post.publishedAt,
    authors: post.author?.name ? [post.author.name] : [SITE_BRAND.name],
    noIndex: Boolean(post.seo?.noIndex),
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const categoryIds = post.categories?.map((c) => c._id) || [];
  const relatedPosts = await getRelatedPosts(post._id, categoryIds);
  const headings = extractHeadings(post.body || []);
  const coverUrl = getSanityImageUrl(post.mainImage, 1400);
  const authorImageUrl = getSanityImageUrl(post.author?.image, 200);
  const updatedDate = post.updatedAt || post._updatedAt || post.publishedAt;

  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    headline: post.title,
    description: post.seo?.metaDescription || post.excerpt,
    ...(coverUrl ? { image: [coverUrl] } : {}),
    datePublished: post.publishedAt,
    dateModified: updatedDate,
    inLanguage: "en-IN",
    author: post.author?.name
      ? {
          "@type": "Person",
          name: post.author.name,
          ...(post.author.role ? { jobTitle: post.author.role } : {}),
          ...(post.author.socialLinks?.website
            ? { url: post.author.socialLinks.website }
            : {}),
        }
      : {
          "@id": `${absoluteUrl("/")}#organization`,
        },
    publisher: {
      "@id": `${absoluteUrl("/")}#organization`,
    },
    ...(post.categories && post.categories.length > 0
      ? { articleSection: post.categories.map((c) => c.title) }
      : {}),
    ...(post.seo?.keywords && post.seo.keywords.length > 0
      ? { keywords: post.seo.keywords.join(", ") }
      : {}),
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={articleSchema} />
      {post.faqs && post.faqs.length > 0 && (
        <JsonLd data={buildFaqSchema(post.faqs, `/blog/${post.slug}`)} />
      )}

      <div className="bg-[var(--bn-bg)] pt-28 pb-16 transition-colors duration-300 sm:pt-32 sm:pb-24">
        <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
          {/* Top Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all articles</span>
            </Link>

            <nav aria-label="Breadcrumb" className="text-xs text-[var(--bn-subtle)]">
              <Link href="/" className="hover:text-[var(--bn-gold)]">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/blog" className="hover:text-[var(--bn-gold)]">
                Blog
              </Link>{" "}
              / <span className="text-[var(--bn-gold)]">{post.title}</span>
            </nav>
          </div>

          {/* Integrated Sanity Studio Bar for this exact post */}
          <div className="mt-6">
            <BlogStudioBar
              isConfigured={isSanityConfigured}
              postId={post._id}
              postTitle={post.title}
            />
          </div>

          <article className="mt-10">
            <header>
              {post.categories && post.categories.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {post.categories.map((cat) => (
                    <Link
                      key={cat._id}
                      href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-bold text-[var(--bn-gold)] hover:bg-[var(--bn-gold)] hover:text-[#0A0A0A]"
                    >
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {cat.title}
                    </Link>
                  ))}
                </div>
              )}

              <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-[var(--bn-text-secondary)]">
                {post.excerpt}
              </p>

              {/* Visible Authorship & Recency Metadata (GEO E-E-A-T + Freshness) */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[var(--bn-border)] py-4 text-sm text-[var(--bn-subtle)]">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--bn-text)]">
                  <User className="h-4 w-4 text-[var(--bn-gold)]" aria-hidden="true" />
                  <span>{post.author?.name || SITE_BRAND.name}</span>
                  {post.author?.role && (
                    <span className="text-xs font-normal text-[var(--bn-subtle)]">
                      · {post.author.role}
                    </span>
                  )}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[var(--bn-gold)]" aria-hidden="true" />
                  <span>Published:</span>
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                </span>

                {updatedDate && updatedDate !== post.publishedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-4 w-4 text-[var(--bn-gold)]" aria-hidden="true" />
                    <span>Updated:</span>
                    <time dateTime={updatedDate}>{formatDate(updatedDate)}</time>
                  </span>
                )}

                {post.readTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--bn-gold)]" aria-hidden="true" />
                    <span>{post.readTime} min read</span>
                  </span>
                )}
              </div>
            </header>

            {coverUrl && (
              <figure className="mt-8 overflow-hidden rounded-3xl border border-[var(--bn-border)] bg-[var(--bn-card)]">
                <img
                  src={coverUrl}
                  alt={post.mainImage?.alt || post.title}
                  className="max-h-[540px] w-full object-cover"
                />
                {post.mainImage?.caption && (
                  <figcaption className="border-t border-[var(--bn-border)] px-6 py-3 text-center text-xs text-[var(--bn-subtle)]">
                    {post.mainImage.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* GEO Answer-First Summary & Key Takeaways Box */}
            {(post.answerSummary ||
              (post.keyTakeaways && post.keyTakeaways.length > 0)) && (
              <section
                aria-label="Quick answer and key takeaways"
                className="mt-10 rounded-3xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)]/40 p-6 sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                  Quick Answer & Key Takeaways
                </p>
                {post.answerSummary && (
                  <p className="mt-3 text-base leading-relaxed font-medium text-[var(--bn-text)]">
                    {post.answerSummary}
                  </p>
                )}
                {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {post.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--bn-text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* Content Grid: Optional TOC + Article Body */}
            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              {headings.length > 1 && (
                <aside className="lg:col-span-4">
                  <div className="rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-6 lg:sticky lg:top-28">
                    <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                      In This Article
                    </h2>
                    <nav aria-label="Table of contents" className="mt-4">
                      <ul className="space-y-2.5 text-sm">
                        {headings.map((h) => (
                          <li
                            key={h.id}
                            className={h.level === "h3" ? "pl-4" : ""}
                          >
                            <a
                              href={`#${h.id}`}
                              className="text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
                            >
                              {h.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </aside>
              )}

              <div
                className={
                  headings.length > 1 ? "lg:col-span-8" : "lg:col-span-12"
                }
              >
                {post.body && post.body.length > 0 ? (
                  <PortableTextContent value={post.body} />
                ) : (
                  <p className="text-base text-[var(--bn-text-secondary)]">
                    This article is ready for content in Sanity Studio.
                  </p>
                )}

                {/* Visible Article FAQs (Paired with FAQPage JSON-LD) */}
                {post.faqs && post.faqs.length > 0 && (
                  <section
                    id="article-faqs"
                    aria-labelledby="article-faqs-heading"
                    className="mt-14 border-t border-[var(--bn-border)] pt-10"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                      Frequently Asked Questions
                    </p>
                    <h2
                      id="article-faqs-heading"
                      className="mt-2 text-2xl font-bold text-[var(--bn-text)] sm:text-3xl"
                    >
                      Common questions about this topic
                    </h2>
                    <dl className="mt-6 space-y-4">
                      {post.faqs.map((faq, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-5"
                        >
                          <dt className="text-base font-bold text-[var(--bn-text)]">
                            {faq.question}
                          </dt>
                          <dd className="mt-2 text-sm leading-relaxed text-[var(--bn-text-secondary)]">
                            {faq.answer}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                {/* Author E-E-A-T Trust Box */}
                {post.author && (
                  <section
                    aria-label="About the author"
                    className="mt-14 flex flex-col gap-5 rounded-3xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-6 sm:flex-row sm:items-center sm:p-8"
                  >
                    {authorImageUrl ? (
                      <img
                        src={authorImageUrl}
                        alt={post.author.image?.alt || post.author.name}
                        className="h-20 w-20 shrink-0 rounded-full border-2 border-[var(--bn-gold-border)] object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] text-xl font-bold text-[var(--bn-gold)]">
                        {post.author.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                        Written By
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[var(--bn-text)]">
                        {post.author.name}
                      </h3>
                      {post.author.role && (
                        <p className="text-sm font-medium text-[var(--bn-text-secondary)]">
                          {post.author.role}
                        </p>
                      )}
                      {post.author.credentials && (
                        <p className="mt-1 text-xs text-[var(--bn-subtle)]">
                          {post.author.credentials}
                        </p>
                      )}
                      {post.author.bio && (
                        <p className="mt-3 text-sm leading-relaxed text-[var(--bn-text-secondary)]">
                          {post.author.bio}
                        </p>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </article>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section
              aria-labelledby="related-articles-heading"
              className="mt-20 border-t border-[var(--bn-border)] pt-14"
            >
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                    Keep Reading
                  </p>
                  <h2
                    id="related-articles-heading"
                    className="mt-2 text-2xl font-bold text-[var(--bn-text)] sm:text-3xl"
                  >
                    Related Insights
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bn-gold)] hover:underline"
                >
                  All articles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel._id}
                    href={`/blog/${rel.slug}`}
                    className="group rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--bn-gold)]/60"
                  >
                    <p className="text-xs text-[var(--bn-subtle)]">
                      {formatDate(rel.publishedAt)}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--bn-text-secondary)]">
                      {rel.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <ContactCtaSection
        eyebrow="Ready to Grow?"
        heading="Turn search and AI visibility into real business enquiries."
        body="Talk to Brands Nerve about website design, SEO & GEO, social media marketing, or video production."
        buttonLabel="Start a Conversation"
        smallLine="Clear thinking. Distinctive creative. Digital built to move you forward."
        surface="surface"
      />
    </>
  );
}
