import { notFound, redirect } from "next/navigation";

import { auth } from "@/auth";
import StartupForm from "@/components/StartupForm";
import { client } from "@/sanity/lib/client";
import { STARTUP_BY_ID_QUERY } from "@/sanity/lib/queries";

export const metadata = {
  title: "Edit post",
};

export default async function EditStartupPage({ params }) {
  const { id } = await params;
  const session = await auth();

  if (!session?.id) redirect("/");

  const post = await client
    .withConfig({ useCdn: false })
    .fetch(STARTUP_BY_ID_QUERY, { id });

  if (!post) notFound();

  // The action re-checks this, but bouncing early avoids showing a form the
  // user could never submit.
  if (post.author?._id !== session.id) redirect(`/startup/${id}`);

  return (
    <>
      <section className="green_container min-h-[230px]">
        <h1 className="heading">Edit Your Post</h1>
        <p className="sub-heading mt-2">
          Update the details and save when you&apos;re happy with them.
        </p>
      </section>

      <StartupForm post={post} />
    </>
  );
}
