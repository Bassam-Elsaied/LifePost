import { Suspense } from "react";
import { notFound } from "next/navigation";

import { auth } from "@/auth";
import EditBioDialog from "@/components/EditBioDialog";
import { PostCardSkeleton } from "@/components/PostCard";
import ProfileImage from "@/components/ProfileImage";
import UserStartups from "@/components/UserStartups";
import { client } from "@/sanity/lib/client";
import { AUTHOR_BY_ID_QUERY_PROFILE } from "@/sanity/lib/queries";

/**
 * User Profile Page Component
 * Displays user information and their startups
 * @param {Object} params - Route parameters containing user ID
 */
export default async function UserProfilePage({ params }) {
  const { id } = await params;

  const session = await auth();

  const user = await client.fetch(AUTHOR_BY_ID_QUERY_PROFILE, { id });

  if (!user) notFound();

  const isOwnProfile = session?.id === id;

  return (
    <section className="profile_container">
      {/* User Profile Card */}
      <div className="profile_card">
        <div className="profile_title">
          <h1 className="text-24-black line-clamp-1 text-center uppercase">
            {user.name}
          </h1>
        </div>

        <ProfileImage user={user} isOwnProfile={isOwnProfile} />

        <div className="mt-7 space-y-3 text-center">
          <p className="text-2xl font-semibold text-white">@{user?.username}</p>

          {user?.bio ? (
            <p className="text-14-normal">{user.bio}</p>
          ) : (
            !isOwnProfile && (
              <p className="text-14-normal italic">
                This builder hasn&apos;t written a bio yet.
              </p>
            )
          )}

          {isOwnProfile && (
            <div className="flex justify-center pt-1">
              <EditBioDialog bio={user?.bio ?? ""} />
            </div>
          )}
        </div>
      </div>

      {/* User's Startups Section */}
      <div className="flex flex-1 flex-col gap-5 lg:-mt-5">
        <h2 className="text-30-bold">
          {isOwnProfile ? "Your" : "All"} Startups
        </h2>

        <ul className="card_grid-sm">
          <Suspense fallback={<PostCardSkeleton count={4} />}>
            <UserStartups id={id} isOwnProfile={isOwnProfile} />
          </Suspense>
        </ul>
      </div>
    </section>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  const user = await client.fetch(AUTHOR_BY_ID_QUERY_PROFILE, { id });

  return {
    title: user?.name || "User Profile",
    description: user?.bio || "View user profile and their startups",
  };
}
