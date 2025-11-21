"use client";

import { useEffect, useState } from "react";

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
export default function SanityLiveWrapper() {
  const [SanityLive, setSanityLive] = useState(null);

  useEffect(() => {
    // Only enable if explicitly requested via query param or env var
    // This prevents CORS errors when CORS is not configured in Sanity
    const urlParams = new URLSearchParams(window.location.search);
    const enableLive =
      urlParams.get("preview") === "true" ||
      process.env.NEXT_PUBLIC_ENABLE_SANITY_LIVE === "true";

    if (enableLive) {
      import("@/sanity/lib/live-client")
        .then((module) => {
          setSanityLive(() => module.SanityLive);
        })
        .catch((err) => {
          console.warn(
            "Sanity Live Preview unavailable. Make sure CORS is configured in Sanity dashboard:",
            err
          );
        });
    }
  }, []);

  // Don't render if not enabled
  if (!SanityLive) {
    return null;
  }

  return <SanityLive />;
}
