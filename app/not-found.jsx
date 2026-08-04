import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="green_container min-h-screen">
      <div className="w-full max-w-xl rounded-[30px] border-[5px] border-black bg-white p-8 text-center shadow-nb-lg sm:p-10">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl border-[4px] border-black bg-secondary shadow-nb">
          <Compass className="size-10" aria-hidden="true" />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-black-300">
          Error 404
        </p>
        <h1 className="mt-2 text-[40px] font-extrabold uppercase leading-tight sm:text-[52px]">
          Lost in space
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[16px] text-black-100">
          This page doesn&apos;t exist, or the post you were looking for has been
          taken down.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="btn-brand inline-flex items-center justify-center gap-2 px-6 py-3"
          >
            <Home className="size-5" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/?search="
            className="inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 font-bold shadow-nb nb-press hover:bg-white-100"
          >
            <Search className="size-5" aria-hidden="true" />
            Browse posts
          </Link>
        </div>
      </div>
    </main>
  );
}
