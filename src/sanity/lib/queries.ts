import { groq } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

export interface SanityCategory {
  _id: string;
  title: string;
  slug: string;
  description?: string;
}

export interface SanityAuthor {
  _id: string;
  name: string;
  slug?: string;
  role?: string;
  credentials?: string;
  bio?: string;
  image?: SanityImageSource & { alt?: string };
  socialLinks?: {
    website?: string;
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
}

export interface SanityFaqItem {
  question: string;
  answer: string;
}

export interface SanitySeo {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export interface SanityPostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  _updatedAt?: string;
  readTime?: number;
  featured?: boolean;
  mainImage?: SanityImageSource & { alt?: string; caption?: string };
  author?: {
    name: string;
    role?: string;
    image?: SanityImageSource & { alt?: string };
  };
  categories?: SanityCategory[];
}

export interface SanityPostDetail extends SanityPostSummary {
  answerSummary?: string;
  keyTakeaways?: string[];
  body?: PortableTextBlock[];
  faqs?: SanityFaqItem[];
  seo?: SanitySeo;
  author?: SanityAuthor;
}

const POST_SUMMARY_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  updatedAt,
  _updatedAt,
  readTime,
  featured,
  mainImage {
    ...,
    alt,
    caption
  },
  author->{
    _id,
    name,
    "slug": slug.current,
    role,
    image { ..., alt }
  },
  categories[]->{
    _id,
    title,
    "slug": slug.current
  }
`;

export async function getAllPosts({
  categorySlug,
  searchQuery,
}: {
  categorySlug?: string;
  searchQuery?: string;
} = {}): Promise<SanityPostSummary[]> {
  if (!client) return [];

  const filters = ['_type == "post"', "defined(slug.current)"];
  const params: Record<string, string> = {};

  if (categorySlug) {
    filters.push("$categorySlug in categories[]->slug.current");
    params.categorySlug = categorySlug;
  }

  if (searchQuery && searchQuery.trim()) {
    filters.push(
      "(title match $searchPattern || excerpt match $searchPattern || answerSummary match $searchPattern)"
    );
    params.searchPattern = `*${searchQuery.trim()}*`;
  }

  const query = groq`*[${filters.join(" && ")}] | order(featured desc, publishedAt desc) {
    ${POST_SUMMARY_FIELDS}
  }`;

  try {
    return await client.fetch<SanityPostSummary[]>(query, params);
  } catch (error) {
    console.error("Failed to fetch Sanity posts:", error);
    return [];
  }
}

export async function getAllCategories(): Promise<SanityCategory[]> {
  if (!client) return [];

  const query = groq`*[_type == "category" && defined(slug.current)] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description
  }`;

  try {
    return await client.fetch<SanityCategory[]>(query);
  } catch (error) {
    console.error("Failed to fetch Sanity categories:", error);
    return [];
  }
}

export async function getPostBySlug(
  slug: string
): Promise<SanityPostDetail | null> {
  if (!client) return null;

  const query = groq`*[_type == "post" && slug.current == $slug][0] {
    ${POST_SUMMARY_FIELDS},
    answerSummary,
    keyTakeaways,
    body,
    faqs,
    seo,
    author->{
      _id,
      name,
      "slug": slug.current,
      role,
      credentials,
      bio,
      image { ..., alt },
      socialLinks
    }
  }`;

  try {
    return await client.fetch<SanityPostDetail | null>(query, { slug });
  } catch (error) {
    console.error(`Failed to fetch Sanity post "${slug}":`, error);
    return null;
  }
}

export async function getRelatedPosts(
  currentPostId: string,
  categoryIds: string[] = []
): Promise<SanityPostSummary[]> {
  if (!client) return [];

  const query = groq`*[
    _type == "post" &&
    _id != $currentPostId &&
    defined(slug.current)
  ] | order(
    count((categories[]._ref)[@ in $categoryIds]) desc,
    publishedAt desc
  )[0...3] {
    ${POST_SUMMARY_FIELDS}
  }`;

  try {
    return await client.fetch<SanityPostSummary[]>(query, {
      currentPostId,
      categoryIds,
    });
  } catch (error) {
    console.error("Failed to fetch related Sanity posts:", error);
    return [];
  }
}

export async function getAllPostSlugsForSitemap(): Promise<
  Array<{ slug: string; updatedAt: string }>
> {
  if (!client) return [];

  const query = groq`*[_type == "post" && defined(slug.current) && seo.noIndex != true] | order(publishedAt desc) {
    "slug": slug.current,
    "updatedAt": coalesce(updatedAt, _updatedAt, publishedAt)
  }`;

  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Failed to fetch Sanity sitemap slugs:", error);
    return [];
  }
}
