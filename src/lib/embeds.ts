/**
 * Safely converts standard Spotify or YouTube share links into clean embed URLs.
 * Returns null if the link is empty or unrecognized.
 */
export function getEmbedUrl(
  provider: "spotify" | "youtube",
  rawUrl: string
): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);

    if (provider === "spotify") {
      if (!url.hostname.includes("spotify.com")) return null;
      // Already an embed URL
      if (url.pathname.startsWith("/embed/")) {
        return trimmed;
      }
      // Handles /track/id, /intl-es/track/id, /playlist/id, /album/id, /episode/id
      const match = url.pathname.match(
        /(?:\/intl-[a-z-]+)?\/(track|playlist|album|episode|show)\/([a-zA-Z0-9]+)/
      );
      if (!match) return null;
      const [, kind, id] = match;
      return `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
    }

    if (provider === "youtube") {
      let videoId: string | null = null;
      if (url.hostname === "youtu.be") {
        videoId = url.pathname.replace(/^\//, "").split("/")[0] || null;
      } else if (url.hostname.includes("youtube.com")) {
        if (url.pathname.startsWith("/embed/")) {
          videoId = url.pathname.split("/")[2] || null;
        } else if (url.pathname.startsWith("/shorts/")) {
          videoId = url.pathname.split("/")[2] || null;
        } else {
          videoId = url.searchParams.get("v");
        }
      }

      if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;
      return `https://www.youtube.com/embed/${videoId}`;
    }

    return null;
  } catch {
    return null;
  }
}
