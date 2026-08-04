import { SanityLive } from "@/sanity/lib/live";

/**
 * SanityLiveWrapper - Conditionally renders Sanity Live Preview
 *
 * To enable Sanity Live Preview:
 * 1. Configure CORS in your Sanity project dashboard:
 *    - Go to https://www.sanity.io/manage
 *    - Select your project
 *    - Go to API settings
 *    - Add your localhost URL (e.g., http://localhost:3001) to CORS origins
 *
 * 2. Enable it by adding ?preview=true to the URL or set NEXT_PUBLIC_ENABLE_SANITY_LIVE=true
 */
export default function SanityLiveWrapper({ preview }) {
  const enableLive =
    preview === "true" || process.env.NEXT_PUBLIC_ENABLE_SANITY_LIVE === "true";

  if (!enableLive) {
    return null;
  }

  return <SanityLive />;
}
