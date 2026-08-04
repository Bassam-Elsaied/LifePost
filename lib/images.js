/**
 * Hosts we control and can safely route through the Next image optimizer.
 * Everything else is a url a user typed in, and running those through the
 * optimizer makes our server fetch arbitrary remote hosts — which breaks
 * whenever the upstream rejects it (403/412/429) and is slow when it doesn't.
 */
const OPTIMIZABLE_HOSTS = new Set([
  "cdn.sanity.io",
  "avatars.githubusercontent.com",
  "lh3.googleusercontent.com",
]);

export function shouldOptimizeImage(src) {
  if (!src || typeof src !== "string") return false;

  // Assets served from /public.
  if (src.startsWith("/")) return true;

  if (src.startsWith("data:") || src.startsWith("blob:")) return false;

  try {
    return OPTIMIZABLE_HOSTS.has(new URL(src).hostname);
  } catch {
    return false;
  }
}
