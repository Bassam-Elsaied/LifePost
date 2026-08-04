import "server-only";

import { defineLive } from "next-sanity/live";
import { client } from "@/sanity/lib/client";

// No tokens: this app only reads published content, so draft previewing is off.
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: false,
  browserToken: false,
});
