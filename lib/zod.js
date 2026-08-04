import { z } from "zod";

export const formSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title needs at least 3 characters." })
    .max(100, { message: "Title can't be longer than 100 characters." }),
  description: z
    .string()
    .min(20, { message: "Description needs at least 20 characters." })
    .max(500, { message: "Description can't be longer than 500 characters." }),
  category: z
    .string()
    .min(3, { message: "Category needs at least 3 characters." })
    .max(20, { message: "Category can't be longer than 20 characters." }),
  link: z
    .string()
    .url({ message: "Enter a valid image URL, starting with https://" })
    .refine(
      async (url) => {
        try {
          const res = await fetch(url, { method: "HEAD" });
          const contentType = res.headers.get("content-type");

          return contentType?.startsWith("image/");
        } catch {
          return false;
        }
      },
      { message: "That URL doesn't point to an image we can load." }
    ),
  pitch: z
    .string()
    .min(10, { message: "Your pitch needs at least 10 characters." }),
});
