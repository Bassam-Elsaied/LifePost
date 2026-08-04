"use server";

import { auth } from "@/auth";
import { BIO_MAX_LENGTH } from "@/lib/constants";
import { parseServerActionResponse } from "@/lib/utils";
import { client } from "@/sanity/lib/client";
import { STARTUP_AUTHOR_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-clint";
import { revalidatePath, revalidateTag } from "next/cache";
import slugify from "slugify";

export const createPitch = async (state, form, pitch) => {
  const session = await auth();

  if (!session)
    return parseServerActionResponse({
      error: "Not signed in",
      status: "ERROR",
    });

  const { title, description, category, link } = Object.fromEntries(
    Array.from(form).filter(([key]) => key !== "pitch")
  );

  const slug = slugify(title, { lower: true, strict: true });

  try {
    const startup = {
      title,
      description,
      category,
      image: link,
      slug: {
        _type: "slug",
        current: slug,
      },
      author: {
        _type: "reference",
        _ref: session?.id,
      },
      pitch,
    };

    const result = await writeClient.create({ _type: "startup", ...startup });

    revalidateTag("startup");
    revalidatePath("/");
    revalidatePath(`/user/${session.id}`);

    return parseServerActionResponse({
      ...result,
      error: "",
      status: "SUCCESS",
    });
  } catch (error) {
    console.log(error);

    return parseServerActionResponse({
      error: JSON.stringify(error),
      status: "ERROR",
    });
  }
};

export async function updateStartup(id, form, pitch) {
  const session = await auth();

  if (!session?.id)
    return parseServerActionResponse({
      error: "You need to be signed in to edit a post.",
      status: "ERROR",
    });

  try {
    const existing = await client
      .withConfig({ useCdn: false })
      .fetch(STARTUP_AUTHOR_QUERY, { id });

    if (!existing)
      return parseServerActionResponse({
        error: "That post no longer exists.",
        status: "ERROR",
      });

    if (existing.authorId !== session.id)
      return parseServerActionResponse({
        error: "You can only edit your own posts.",
        status: "ERROR",
      });

    const { title, description, category, link } = Object.fromEntries(
      Array.from(form).filter(([key]) => key !== "pitch")
    );

    await writeClient
      .patch(id)
      .set({
        title,
        description,
        category,
        image: link,
        slug: {
          _type: "slug",
          current: slugify(title, { lower: true, strict: true }),
        },
        pitch,
      })
      .commit();

    revalidateTag("startup");
    revalidatePath("/");
    revalidatePath(`/startup/${id}`);
    revalidatePath(`/user/${session.id}`);

    return parseServerActionResponse({ _id: id, error: "", status: "SUCCESS" });
  } catch (error) {
    console.error("Error updating startup:", error);

    return parseServerActionResponse({
      error: "Failed to save your changes. Please try again.",
      status: "ERROR",
    });
  }
}

export async function updateBio(bio) {
  const session = await auth();

  if (!session?.id)
    return parseServerActionResponse({
      error: "You need to be signed in to edit your bio.",
      status: "ERROR",
    });

  const trimmed = (bio ?? "").trim();

  if (trimmed.length > BIO_MAX_LENGTH)
    return parseServerActionResponse({
      error: `Your bio can't be longer than ${BIO_MAX_LENGTH} characters.`,
      status: "ERROR",
    });

  try {
    // Patching `session.id` directly means there's no id to tamper with:
    // you can only ever write to your own author document.
    await writeClient.patch(session.id).set({ bio: trimmed }).commit();

    revalidateTag("author");
    revalidatePath(`/user/${session.id}`);

    return parseServerActionResponse({ error: "", status: "SUCCESS" });
  } catch (error) {
    console.error("Error updating bio:", error);

    return parseServerActionResponse({
      error: "Failed to save your bio. Please try again.",
      status: "ERROR",
    });
  }
}

export async function deleteStartup(id) {
  const session = await auth();

  if (!session?.id)
    return parseServerActionResponse({
      error: "You need to be signed in to delete a post.",
      status: "ERROR",
    });

  try {
    // Never trust the caller's word for ownership: this action is reachable
    // from anywhere with just a document id.
    const startup = await client
      .withConfig({ useCdn: false })
      .fetch(STARTUP_AUTHOR_QUERY, { id });

    if (!startup)
      return parseServerActionResponse({
        error: "That post no longer exists.",
        status: "ERROR",
      });

    if (startup.authorId !== session.id)
      return parseServerActionResponse({
        error: "You can only delete your own posts.",
        status: "ERROR",
      });

    await writeClient.delete(id);

    revalidateTag("startup");
    revalidatePath("/");
    revalidatePath(`/user/${session.id}`);
    revalidatePath(`/startup/${id}`);

    return parseServerActionResponse({ error: "", status: "SUCCESS" });
  } catch (error) {
    console.error("Error deleting startup:", error);

    return parseServerActionResponse({
      error: "Failed to delete the post. Please try again.",
      status: "ERROR",
    });
  }
}
