/**
 * Extracts an 11-character YouTube video ID from standard watch, short, embed, or share URLs.
 */
export function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id || null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const vParam = parsed.searchParams.get("v");
      if (vParam) return vParam;

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        (segments[0] === "shorts" ||
          segments[0] === "embed" ||
          segments[0] === "live") &&
        segments[1]
      ) {
        return segments[1];
      }
    }

    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnailUrl(
  url: string,
  quality: "hqdefault" | "maxresdefault" | "oar2" | "hq2" = "hqdefault"
): string | null {
  const id = extractYouTubeId(url);
  if (!id) return null;
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}
