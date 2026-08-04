import { auth } from "@/auth";
import { validateImageFile } from "@/lib/imageConstants";
import { uploadImageToSanity } from "@/lib/imageUpload";

const json = (body, status) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

/**
 * Generic authenticated image upload, used for post cover images.
 */
export async function POST(request) {
  try {
    const session = await auth();

    if (!session?.id) {
      return json({ error: "You need to be signed in." }, 401);
    }

    const formData = await request.formData();
    const file = formData.get("file");

    const validation = validateImageFile(file);
    if (!validation.ok) {
      return json({ error: validation.error }, validation.status);
    }

    const url = await uploadImageToSanity(file);

    return json({ url }, 200);
  } catch (error) {
    console.error("Image upload failed:", error);
    return json({ error: "Failed to upload the image." }, 500);
  }
}
