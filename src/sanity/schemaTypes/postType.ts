import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "geo", title: "GEO & FAQs" },
    { name: "seo", title: "SEO & Metadata" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Post Title (H1)",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().min(10).max(120),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt / Summary",
      type: "text",
      rows: 3,
      group: "content",
      description:
        "Concise 1-2 sentence summary used on blog listing cards and fallback meta description.",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "mainImage",
      title: "Featured Cover Image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative Text",
        }),
        defineField({
          name: "caption",
          type: "string",
          title: "Image Caption",
        }),
      ],
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      group: "content",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "updatedAt",
      title: "Last Updated Date (GEO Recency Signal)",
      type: "datetime",
      group: "content",
      description: "Update this only when making a real factual or content update.",
    }),
    defineField({
      name: "readTime",
      title: "Estimated Read Time (minutes)",
      type: "number",
      group: "content",
      initialValue: 5,
      validation: (rule) => rule.min(1).max(60),
    }),
    defineField({
      name: "featured",
      title: "Featured Post",
      type: "boolean",
      group: "content",
      initialValue: false,
    }),
    defineField({
      name: "body",
      title: "Article Body",
      type: "blockContent",
      group: "content",
    }),
    // GEO Fields
    defineField({
      name: "answerSummary",
      title: "Direct Answer Summary (GEO Answer-First Block)",
      type: "text",
      rows: 4,
      group: "geo",
      description:
        "Self-contained 2-4 sentence direct answer to the article's core question so ChatGPT, Gemini, and Perplexity can cite it cleanly.",
    }),
    defineField({
      name: "keyTakeaways",
      title: "Key Takeaways",
      type: "array",
      group: "geo",
      of: [{ type: "string" }],
      description: "3-5 concrete, quotable takeaways with numbers or specific conditions.",
    }),
    defineField({
      name: "faqs",
      title: "Article FAQs (Generates FAQPage JSON-LD)",
      type: "array",
      group: "geo",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "question" },
          },
        }),
      ],
    }),
    // SEO Fields
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "object",
      group: "seo",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta Title (50-60 chars)",
          type: "string",
          validation: (rule) => rule.max(70),
        }),
        defineField({
          name: "metaDescription",
          title: "Meta Description (140-160 chars)",
          type: "text",
          rows: 3,
          validation: (rule) => rule.max(170),
        }),
        defineField({
          name: "focusKeyword",
          title: "Primary Focus Keyword",
          type: "string",
        }),
        defineField({
          name: "keywords",
          title: "Additional Keywords",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "noIndex",
          title: "Hide from Search Engines (noindex)",
          type: "boolean",
          initialValue: false,
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Published Date, Newest",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage",
      publishedAt: "publishedAt",
    },
    prepare({ title, author, media, publishedAt }) {
      const dateLabel = publishedAt
        ? new Date(publishedAt).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        : "Draft";
      return {
        title,
        subtitle: `${author ? `${author} · ` : ""}${dateLabel}`,
        media,
      };
    },
  },
});
