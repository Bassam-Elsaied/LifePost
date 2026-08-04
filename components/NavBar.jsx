import Link from "next/link";
import { BadgePlus, Send } from "lucide-react";

import { auth } from "@/auth";
import SignInDialog from "./SigninDialog";
import SignOutDialog from "./SignOutDialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AUTHOR_BY_ID_QUERY_PROFILE } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";

const UserAvatar = ({ author }) => (
  <Avatar className="size-10 border-[3px] border-black shadow-nb transition-transform hover:scale-105">
    <AvatarImage
      src={author?.image || ""}
      alt=""
      className="object-cover"
    />
    <AvatarFallback className="bg-secondary font-bold text-black">
      {author?.name?.[0]?.toUpperCase() || "AU"}
    </AvatarFallback>
  </Avatar>
);

const Navbar = async () => {
  const session = await auth();

  // Deliberately not `sanityFetch`: that caches indefinitely and is only
  // invalidated by <SanityLive />, which this app doesn't mount. This is
  // per-user data that has to reflect an avatar change immediately.
  const author = session?.id
    ? await client
        .withConfig({ useCdn: false })
        .fetch(AUTHOR_BY_ID_QUERY_PROFILE, { id: session.id })
        .catch(() => null)
    : null;

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-black bg-white/90 backdrop-blur-md font-work-sans">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3"
      >
        <Link href="/" className="group rounded-lg" aria-label="LifePost home">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl border-[3px] border-black bg-primary shadow-nb transition-transform group-hover:-rotate-6">
              <Send className="size-4 text-white" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight">
              <span className="text-primary">Life</span>Post
            </h2>
          </div>
        </Link>

        <div className="flex items-center gap-3 text-black sm:gap-5">
          {session?.user ? (
            <>
              <Link
                href="/startup/create"
                className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-secondary px-4 py-2 font-bold shadow-nb nb-press max-sm:px-2.5"
              >
                <BadgePlus className="size-5" aria-hidden="true" />
                <span className="max-sm:sr-only">Create</span>
              </Link>

              <SignOutDialog />

              <Link
                href={`/user/${session.id}`}
                className="rounded-full"
                aria-label="Your profile"
              >
                <UserAvatar author={author} />
              </Link>
            </>
          ) : (
            <SignInDialog />
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
