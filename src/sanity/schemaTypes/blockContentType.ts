import { defineArrayMember, defineField, defineType } from "sanity";

export const blockContentType = defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2 (Section Heading)", value: "h2" },
        { title: "H3 (Subheading)", value: "h3" },
        { title: "H4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          {
            title: "URL",
            name: "link",
            type: "object",
            fields: [
              defineField({
                title: "URL",
                name: "href",
                type: "url",
                validation: (rule) =>
                  rule.uri({
                    allowRelative: true,
                    scheme: ["http", "https", "mailto", "tel"],
                  }),
              }),
              defineField({
                title: "Open in new tab",
                name: "blank",
                type: "boolean",
                initialValue: false,
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative Text (Required for SEO)",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          type: "string",
          title: "Caption",
        }),
      ],
    }),
    defineArrayMember({
      name: "callout",
      title: "GEO Callout / Key Fact Box",
      type: "object",
      fields: [
        defineField({
          name: "title",
          title: "Heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "body",
          title: "Content",
          type: "text",
          rows: 4,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "tone",
          title: "Style",
          type: "string",
          options: {
            list: [
              { title: "Key Insight", value: "insight" },
              { title: "Pro Tip", value: "tip" },
              { title: "Important Note", value: "note" },
            ],
          },
          initialValue: "insight",
        }),
      ],
      preview: {
        select: { title: "title", subtitle: "tone" },
      },
    }),
    defineArrayMember({
      name: "comparisonTable",
      title: "Semantic Comparison Table (GEO)",
      type: "object",
      fields: [
        defineField({
          name: "caption",
          title: "Table Caption",
          type: "string",
        }),
        defineField({
          name: "headers",
          title: "Column Headers",
          type: "array",
          of: [{ type: "string" }],
          validation: (rule) => rule.min(2),
        }),
        defineField({
          name: "rows",
          title: "Rows",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "tableRow",
              fields: [
                defineField({
                  name: "cells",
                  title: "Cells (match column header order)",
                  type: "array",
                  of: [{ type: "string" }],
                }),
              ],
              preview: {
                select: { cells: "cells" },
                prepare({ cells }) {
                  return {
                    title: Array.isArray(cells) ? cells.join(" | ") : "Row",
                  };
                },
              },
            }),
          ],
        }),
      ],
      preview: {
        select: { title: "caption", headers: "headers" },
        prepare({ title, headers }) {
          return {
            title: title || "Comparison Table",
            subtitle: Array.isArray(headers) ? headers.join(" · ") : "",
          };
        },
      },
    }),
  ],
});
