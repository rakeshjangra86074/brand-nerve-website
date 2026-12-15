import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "../env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) return null;
  return builder.image(source);
}

export function getSanityImageUrl(
  source: SanityImageSource | null | undefined,
  width = 1200
): string | null {
  if (!source || !builder) return null;
  try {
    return builder.image(source).width(width).auto("format").quality(85).url();
  } catch {
    return null;
  }
}
