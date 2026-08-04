import { FileText } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { STARTUPS_BY_AUTHOR_QUERY } from "@/sanity/lib/queries";
import EmptyState from "./EmptyState";
import PostCard from "./PostCard";

export default async function UserStartups({ id, isOwnProfile = false }) {
  const startups = await client.fetch(STARTUPS_BY_AUTHOR_QUERY, { id });

  if (!startups?.length) {
    return (
      <EmptyState
        as="li"
        icon={FileText}
        title={isOwnProfile ? "You haven't posted yet" : "No posts yet"}
        description={
          isOwnProfile
            ? "Share what you're building and it will show up right here."
            : "This builder hasn't shared anything with the community yet."
        }
        action={
          isOwnProfile
            ? { href: "/startup/create", label: "Create your first post" }
            : undefined
        }
      />
    );
  }

  return startups.map((startup) => (
    <PostCard key={startup._id} post={startup} isOwner={isOwnProfile} />
  ));
}
