export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];

export const ACCEPTED_IMAGE_HINT =
  "JPG, PNG, WEBP, GIF or AVIF, up to 5MB.";

/**
 * Shared by the browser (for instant feedback) and the upload routes (as the
 * check that actually counts), so the two can't drift apart.
 */
export function validateImageFile(file) {
  if (!file || typeof file === "string") {
    return { ok: false, status: 400, error: "No image was provided." };
  }

  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      status: 415,
      error: "Unsupported format. Use JPG, PNG, WEBP, GIF or AVIF.",
    };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, status: 413, error: "That image is larger than 5MB." };
  }

  return { ok: true };
}
