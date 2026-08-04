import { EyeIcon, ImageOff, Pencil } from "lucide-react";
import Link from "next/link";

import { formatDate } from "@/lib/utils";
import DeletePostAction from "./DeletePostAction";
import SafeImage from "./SafeImage";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";

const AvatarFallback = ({ name }) => (
  <span className="flex size-12 items-center justify-center rounded-full border-[2px] border-black bg-primary-50 font-bold text-primary">
    {name?.[0]?.toUpperCase() || "?"}
  </span>
);

/**
 * PostCard Component
 * Displays a card with post information including author details, title, views, and image
 * @param {Object} post - Post data containing author, title, views, etc.
 * @param {boolean} isOwner - Shows owner-only controls such as delete.
 */
export default function PostCard({ post, isOwner = false }) {
  const {
    _id,
    _createdAt,
    author,
    title,
    views,
    image,
    category,
    description,
  } = post;

  return (
    <li className="startup-card group">
      {/* Header: Date and View Count */}
      <div className="flex-between">
        <p className="startup-card_date">{formatDate(_createdAt)}</p>
        <div className="flex items-center gap-1.5">
          <EyeIcon className="size-5 text-pinky" aria-hidden="true" />
          <p className="text-14-regular font-semibold">
            {views ?? 0}
            <span className="sr-only"> views</span>
          </p>
        </div>
      </div>

      {/* Author Info and Title Section */}
      <div className="flex-between mt-5 gap-4">
        <div className="min-w-0 flex-1">
          {author?._id ? (
            <Link
              href={`/user/${author._id}`}
              className="inline-block rounded-md"
            >
              <p className="text-16-medium line-clamp-1 text-black-100 transition-colors hover:text-pinky">
                {author?.name || "Anonymous"}
              </p>
            </Link>
          ) : (
            <p className="text-16-medium line-clamp-1 text-black-100">
              Anonymous
            </p>
          )}

          <Link href={`/startup/${_id}`} className="rounded-md">
            <h3 className="text-26-semibold line-clamp-1 transition-colors hover:text-pinky">
              {title}
            </h3>
          </Link>
        </div>

        {/* Author Avatar */}
        <Link
          href={`/user/${author?._id ?? ""}`}
          className="shrink-0 rounded-full"
          aria-label={`View ${author?.name || "author"}'s profile`}
        >
          <SafeImage
            src={author?.image}
            width={48}
            height={48}
            fallback={<AvatarFallback name={author?.name} />}
            className="size-12 rounded-full border-[2px] border-black object-cover transition-transform hover:scale-105"
          />
        </Link>
      </div>

      {/* Post Content: Description and cover art */}
      <p className="startup-card_desc">{description}</p>

      {/* Decorative duplicate of the title link: kept out of the tab order and
          the accessibility tree so the card exposes one link per destination. */}
      <Link
        href={`/startup/${_id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative mt-auto block h-[164px] w-full overflow-hidden rounded-[10px] border-[2px] border-black/10 bg-white-100"
      >
        <SafeImage
          src={image}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          fallback={
            <span className="flex h-full items-center justify-center text-black-300">
              <ImageOff className="size-8" />
            </span>
          }
        />
      </Link>

      {/* Footer: Category and Details Button */}
      <div className="flex-between mt-5 gap-3">
        {category ? (
          <Link
            href={`/?search=${encodeURIComponent(category.toLowerCase())}`}
            className="text-16-medium truncate rounded-md transition-colors hover:text-pinky"
          >
            {category}
          </Link>
        ) : (
          <span />
        )}

        <div className="flex shrink-0 items-center gap-2">
          {isOwner && (
            <>
              <Link
                href={`/startup/${_id}/edit`}
                aria-label={`Edit ${title}`}
                className="inline-flex size-10 items-center justify-center rounded-full border-[3px] border-black bg-white shadow-nb transition-colors hover:bg-secondary active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <Pencil className="size-4" aria-hidden="true" />
              </Link>

              <DeletePostAction id={_id} title={title} />
            </>
          )}

          <Button className="startup-card_btn" asChild>
            <Link href={`/startup/${_id}`}>
              Details
              <span className="sr-only"> about {title}</span>
            </Link>
          </Button>
        </div>
      </div>
    </li>
  );
}

/**
 * Loading placeholders that mirror the real card's shape, so the grid doesn't
 * jump around once data arrives.
 */
export function PostCardSkeleton({ count = 6 }) {
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <li
          key={index}
          className="flex flex-col rounded-[22px] border-[4px] border-black bg-white px-5 py-6 shadow-nb"
        >
          <div className="flex-between">
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-5 w-10 rounded-full" />
          </div>

          <div className="flex-between mt-5 gap-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-3/4" />
            </div>
            <Skeleton className="size-12 rounded-full" />
          </div>

          <div className="my-3 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>

          <Skeleton className="h-[164px] w-full rounded-[10px]" />

          <div className="flex-between mt-5 gap-3">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-11 w-28 rounded-full" />
          </div>
        </li>
      ))}
    </>
  );
}
