"use client";

import { defineLive } from "next-sanity";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, useCdn } from "../env";

// Create a client instance for client-side use
const client = createClient({
  apiVersion,
  dataset,
  projectId,
  useCdn,
});

// Export only SanityLive for client components
export const { SanityLive } = defineLive({ client });

