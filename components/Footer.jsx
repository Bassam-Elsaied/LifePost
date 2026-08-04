import Link from "next/link";
import { Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-[3px] border-black bg-black text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl border-[3px] border-white bg-primary">
              <Send className="size-4" aria-hidden="true" />
            </span>
            <p className="text-2xl font-extrabold tracking-tight">
              <span className="text-secondary">Life</span>Post
            </p>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white-100/70">
            Post your startup, connect with the community, and get noticed.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          <Link
            href="/"
            className="rounded-md text-sm font-medium text-white-100/80 transition-colors hover:text-secondary"
          >
            Browse posts
          </Link>
          <Link
            href="/startup/create"
            className="rounded-md text-sm font-medium text-white-100/80 transition-colors hover:text-secondary"
          >
            Submit a post
          </Link>
          <Link
            href="/studio"
            className="rounded-md text-sm font-medium text-white-100/80 transition-colors hover:text-secondary"
          >
            Studio
          </Link>
        </nav>
      </div>

      <div className="border-t border-white/15 px-6 py-4 flex flex-col items-center justify-center gap-2">
        <p className="mx-auto max-w-7xl text-xs text-white-100/60">
          &copy; 2025 LifePost. All rights reserved.
        </p>
        <a
          href="https://bassam-portfolio2.vercel.app/"
          className="text-xs text-white-100/60 hover:text-secondary"
        >
          Made by Bassam 🩵
        </a>
      </div>
    </footer>
  );
}
