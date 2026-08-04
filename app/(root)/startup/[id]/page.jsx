import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import MarkdownIt from "markdown-it";
import { ImageOff, Pencil } from "lucide-react";

import SafeImage from "@/components/SafeImage";

import { formatDate } from "@/lib/utils";
import { client } from "@/sanity/lib/client";
import {
  PLAYLIST_BY_SLUG_QUERY,
  STARTUP_BY_ID_QUERY,
} from "@/sanity/lib/queries";
import View from "@/components/View";
import PostCard from "@/components/PostCard";
import DeletePostButton from "@/components/DeletePostButton";
import { auth } from "@/auth";
import { deleteStartup } from "@/lib/actions";

// Initialize markdown-it with proper configuration
const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
});

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await client.fetch(STARTUP_BY_ID_QUERY, { id });

  return {
    title: post?.title || "Post",
    description: post?.description || "Read this startup post on LifePost.",
  };
}

export default async function Page({ params }) {
  const session = await auth();

  const { id } = await params;

  const [post, { select: editorPosts }] = await Promise.all([
    client.fetch(STARTUP_BY_ID_QUERY, { id }),
    client.fetch(PLAYLIST_BY_SLUG_QUERY, { slug: "editors-pick" }),
  ]);

  if (!post) notFound();

  const content = md.render(post?.pitch || "") || null;
  const isAuthor = session?.id === post.author?._id;

  return (
    <>
      <section className="green_container min-h-[230px]">
        <p className="tag">{formatDate(post?._createdAt)}</p>

        <h1 className="heading">{post.title}</h1>
        <p className="sub-heading !max-w-5xl">{post.description}</p>
      </section>

      <section className="section_container">
        <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-[22px] border-[4px] border-black bg-white-100 shadow-nb">
          <SafeImage
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            fallback={
              <span className="flex h-full items-center justify-center text-black-300">
                <ImageOff className="size-10" aria-hidden="true" />
              </span>
            }
          />
        </div>

        <div className="mx-auto mt-10 max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/user/${post.author?._id}`}
              className="flex items-center gap-3 rounded-xl"
            >
              <SafeImage
                src={post.author.image}
                width={64}
                height={64}
                className="size-16 rounded-full border-[3px] border-black object-cover"
                fallback={
                  <span className="flex size-16 items-center justify-center rounded-full border-[3px] border-black bg-primary-50 text-xl font-bold text-primary">
                    {post.author.name?.[0]?.toUpperCase() || "?"}
                  </span>
                }
              />

              <span>
                <span className="text-20-medium block">{post.author.name}</span>
                <span className="text-16-medium block !text-black-300">
                  @{post.author.username}
                </span>
              </span>
            </Link>

            {post.category && <p className="category-tag">{post.category}</p>}
          </div>

          <h2 className="text-30-bold">Post Details</h2>

          {content ? (
            <article
              className="prose max-w-none break-words font-work-sans prose-headings:font-extrabold prose-a:text-primary prose-img:rounded-xl prose-img:border-[3px] prose-img:border-black"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="no-result">No details provided</p>
          )}

          {isAuthor && (
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <Link
                href={`/startup/${post._id}/edit`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-black bg-secondary px-6 py-3 font-bold shadow-nb nb-press"
              >
                <Pencil className="size-5" aria-hidden="true" />
                Edit post
              </Link>

              <DeletePostButton
                title={post.title}
                action={async () => {
                  "use server";
                  const result = await deleteStartup(post._id);

                  if (result?.status !== "SUCCESS") {
                    throw new Error(
                      result?.error || "Failed to delete the post."
                    );
                  }

                  redirect("/");
                }}
              />
            </div>
          )}
        </div>

        <hr className="divider" />

        {editorPosts?.length > 0 && (
          <div className="mx-auto max-w-4xl">
            <h2 className="text-30-semibold">Editor Picks</h2>

            <ul className="card_grid-sm mt-7">
              {editorPosts.map((editorPost) => (
                <PostCard key={editorPost._id} post={editorPost} />
              ))}
            </ul>
          </div>
        )}

        <Suspense fallback={<div className="view_skeleton animate-pulse" />}>
          <View id={id} />
        </Suspense>
      </section>
    </>
  );
}
