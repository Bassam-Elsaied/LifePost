import { revalidatePath, revalidateTag } from "next/cache";

import { auth } from "@/auth";
import { validateImageFile } from "@/lib/imageConstants";
import { uploadImageToSanity } from "@/lib/imageUpload";
import { writeClient } from "@/sanity/lib/write-clint";

const json = (body, status) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export async function POST(request) {
  try {
    const session = await auth();

    if (!session?.id) {
      return json({ error: "You need to be signed in." }, 401);
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const userId = formData.get("userId");

    if (session.id !== userId) {
      return json({ error: "You can only update your own profile." }, 403);
    }

    const validation = validateImageFile(file);
    if (!validation.ok) {
      return json({ error: validation.error }, validation.status);
    }

    const url = await uploadImageToSanity(file);

    // `author.image` is a plain url field in the schema, so we store the
    // asset's CDN url rather than an image reference.
    await writeClient.patch(userId).set({ image: url }).commit();

    // The feed caches author images alongside each post.
    revalidateTag("author");
    revalidatePath(`/user/${userId}`);
    revalidatePath("/");

    return json({ message: "Avatar updated", image: url }, 200);
  } catch (error) {
    console.error("Avatar upload failed:", error);
    return json({ error: "Failed to upload the image." }, 500);
  }
}
