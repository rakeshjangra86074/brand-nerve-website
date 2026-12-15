import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import { getSanityImageUrl } from "@/sanity/lib/image";

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractHeadings(
  blocks: PortableTextBlock[] = []
): Array<{ id: string; text: string; level: "h2" | "h3" }> {
  const headings: Array<{ id: string; text: string; level: "h2" | "h3" }> = [];
  for (const block of blocks) {
    if (
      block._type === "block" &&
      (block.style === "h2" || block.style === "h3") &&
      Array.isArray(block.children)
    ) {
      const text = block.children
        .map((child) => ("text" in child ? String(child.text) : ""))
        .join("")
        .trim();
      if (text) {
        headings.push({
          id: slugifyHeading(text),
          text,
          level: block.style === "h2" ? "h2" : "h3",
        });
      }
    }
  }
  return headings;
}

function getBlockPlainText(value: PortableTextBlock): string {
  if (!Array.isArray(value?.children)) return "";
  return value.children
    .map((child) => ("text" in child ? String(child.text) : ""))
    .join("")
    .trim();
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => {
      const id = slugifyHeading(getBlockPlainText(value));
      return (
        <h2
          id={id}
          className="mt-12 mb-4 scroll-mt-28 text-2xl font-bold tracking-tight text-[var(--bn-text)] sm:text-3xl"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const id = slugifyHeading(getBlockPlainText(value));
      return (
        <h3
          id={id}
          className="mt-8 mb-3 scroll-mt-28 text-xl font-semibold tracking-tight text-[var(--bn-text)] sm:text-2xl"
        >
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="mt-6 mb-2 text-lg font-semibold text-[var(--bn-text)]">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="mb-5 text-[16.5px] leading-[1.82] text-[var(--bn-text-secondary)]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 rounded-r-2xl border-l-4 border-[var(--bn-gold)] bg-[var(--bn-gold-soft)]/50 px-6 py-4 text-lg font-medium italic leading-relaxed text-[var(--bn-text)]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-6 list-disc space-y-2.5 pl-6 text-[16.5px] leading-[1.78] text-[var(--bn-text-secondary)] marker:text-[var(--bn-gold)]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-6 list-decimal space-y-2.5 pl-6 text-[16.5px] leading-[1.78] text-[var(--bn-text-secondary)] marker:font-semibold marker:text-[var(--bn-gold)]">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[var(--bn-text)]">{children}</strong>
    ),
    code: ({ children }) => (
      <code className="rounded-md border border-[var(--bn-border)] bg-[var(--bn-surface)] px-1.5 py-0.5 font-mono text-sm text-[var(--bn-gold)]">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={value?.blank || isExternal ? "_blank" : undefined}
          rel={value?.blank || isExternal ? "noopener noreferrer" : undefined}
          className="font-medium text-[var(--bn-gold)] underline decoration-[var(--bn-gold)]/45 underline-offset-4 transition-colors hover:decoration-[var(--bn-gold)]"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const src = getSanityImageUrl(value, 1400);
      if (!src) return null;
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]">
          <img
            src={src}
            alt={value?.alt || "Article illustration"}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          {value?.caption && (
            <figcaption className="border-t border-[var(--bn-border)] px-5 py-3 text-center text-xs text-[var(--bn-subtle)]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }) => (
      <aside className="my-8 rounded-2xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)]/45 p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
          {value?.tone === "tip"
            ? "Pro Tip"
            : value?.tone === "note"
            ? "Important Note"
            : "Key Insight"}
        </p>
        {value?.title && (
          <h3 className="mt-1.5 text-lg font-bold text-[var(--bn-text)]">
            {value.title}
          </h3>
        )}
        <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--bn-text-secondary)]">
          {value?.body}
        </p>
      </aside>
    ),
    comparisonTable: ({ value }) => {
      const headers: string[] = Array.isArray(value?.headers)
        ? value.headers
        : [];
      const rows: Array<{ cells?: string[] }> = Array.isArray(value?.rows)
        ? value.rows
        : [];
      if (headers.length === 0) return null;

      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]">
          <table className="w-full min-w-[560px] border-collapse text-left">
            {value?.caption && (
              <caption className="border-b border-[var(--bn-border)] px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-[var(--bn-subtle)]">
                {value.caption}
              </caption>
            )}
            <thead>
              <tr className="border-b border-[var(--bn-border)] bg-[var(--bn-surface)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--bn-gold)]">
                {headers.map((header, idx) => (
                  <th key={`${header}-${idx}`} scope="col" className="px-5 py-3.5">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--bn-border)] text-sm text-[var(--bn-text-secondary)]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {(row.cells || []).map((cell, cIdx) =>
                    cIdx === 0 ? (
                      <th
                        key={cIdx}
                        scope="row"
                        className="px-5 py-3.5 font-semibold text-[var(--bn-text)]"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td key={cIdx} className="px-5 py-3.5">
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
};

export function PortableTextContent({
  value,
}: {
  value: PortableTextBlock[];
}) {
  return <PortableText value={value} components={components} />;
}
