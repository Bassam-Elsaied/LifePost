import { Suspense } from "react";
import { Rocket, SearchX, Sparkles } from "lucide-react";

import PostCard, { PostCardSkeleton } from "@/components/PostCard";
import EmptyState from "@/components/EmptyState";
import SearchBar from "@/components/SearchBar";
import { sanityFetch } from "@/sanity/lib/live";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import SanityLiveWrapper from "@/components/SanityLiveWrapper";

async function PostsGrid({ search }) {
  // These tags are what we invalidate on publish, delete and avatar change.
  // Without them `sanityFetch` caches forever, since <SanityLive /> — the
  // thing that normally expires it — isn't mounted in this app.
  const { data: posts } = await sanityFetch({
    query: STARTUPS_QUERY,
    params: { search: search || null },
    tags: ["startup", "author"],
  });

  if (!posts?.length) {
    return search ? (
      <EmptyState
        as="li"
        icon={SearchX}
        title={`No matches for "${search}"`}
        description="Try a different keyword, or browse everything the community has posted so far."
        action={{ href: "/", label: "Clear search" }}
      />
    ) : (
      <EmptyState
        as="li"
        icon={Rocket}
        title="No posts yet"
        description="Nothing has been submitted yet. Be the first to share what you're building."
        action={{ href: "/startup/create", label: "Submit the first post" }}
      />
    );
  }

  return posts.map((post) => <PostCard key={post?._id} post={post} />);
}

export default async function Page({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const search = resolvedSearchParams?.search;

  return (
    <>
      {/* hero section */}
      <section className="green_container min-h-[530px]">
        <p className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-secondary px-4 py-1.5 text-sm font-bold uppercase tracking-wide shadow-nb">
          <Sparkles className="size-4" aria-hidden="true" />
          Where builders get discovered
        </p>

        <h1 className="heading">
          Post Your Startup, <br />
          Connect With Community
        </h1>

        <p className="sub-heading !max-w-3xl">
          Submit ideas, vote on posts, and get noticed in virtual competitions.
        </p>

        <SearchBar search={search} />
      </section>

      {/* search results && all posts */}
      <section className="section_container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-30-semibold">
            {search ? (
              <>
                Search results for{" "}
                <span className="text-primary">&ldquo;{search}&rdquo;</span>
              </>
            ) : (
              "All Startup Posts"
            )}
          </h2>

          {search && (
            <p className="text-14-regular">
              Showing posts matching your keyword
            </p>
          )}
        </div>

        <ul className="card_grid mt-7">
          <Suspense
            key={search ?? "all"}
            fallback={<PostCardSkeleton count={6} />}
          >
            <PostsGrid search={search} />
          </Suspense>
        </ul>
      </section>

      <SanityLiveWrapper preview={resolvedSearchParams?.preview} />
    </>
  );
}
