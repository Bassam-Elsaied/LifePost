import { PostCardSkeleton } from "@/components/PostCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex flex-1 flex-col">
      <span className="sr-only">Loading page…</span>

      {/* Mirrors the real hero's height so nothing jumps when data lands. */}
      <section className="green_container min-h-[530px] flex-1 gap-5">
        <Skeleton className="h-8 w-64 rounded-full bg-black/20" />
        <Skeleton className="h-16 w-full max-w-3xl rounded-2xl bg-black/20" />
        <Skeleton className="h-6 w-full max-w-md rounded-full bg-black/20" />
      </section>

      <section className="section_container w-full">
        <Skeleton className="h-9 w-56" />

        <ul className="card_grid mt-7">
          <PostCardSkeleton count={6} />
        </ul>
      </section>
    </div>
  );
}
