import "server-only";

import { writeClient } from "@/sanity/lib/write-clint";

/**
 * Uploads a File to Sanity's asset store and returns its CDN url. The schema
 * stores images as plain url strings, not asset references.
 */
export async function uploadImageToSanity(file) {
  const buffer = Buffer.from(await file.arrayBuffer());

  const asset = await writeClient.assets.upload("image", buffer, {
    filename: file.name,
    contentType: file.type,
  });

  return asset.url;
}
