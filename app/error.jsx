"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Home, RotateCcw, TriangleAlert } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="green_container min-h-screen">
      <div className="w-full max-w-xl rounded-[30px] border-[5px] border-black bg-white p-8 text-center shadow-nb-lg sm:p-10">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl border-[4px] border-black bg-pinky shadow-nb">
          <TriangleAlert className="size-10 text-white" aria-hidden="true" />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-black-300">
          Something broke
        </p>
        <h1 className="mt-2 text-[36px] font-extrabold uppercase leading-tight sm:text-[48px]">
          That didn&apos;t work
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[16px] text-black-100">
          We hit an unexpected error while loading this page. Trying again often
          fixes it.
        </p>

        {error?.message && (
          <p className="mx-auto mt-4 max-w-md break-words rounded-xl border-[2px] border-black/10 bg-white-100 px-4 py-3 text-left font-mono text-xs text-black-100">
            {error.message}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-brand inline-flex items-center justify-center gap-2 px-6 py-3"
          >
            <RotateCcw className="size-5" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 font-bold shadow-nb nb-press hover:bg-white-100"
          >
            <Home className="size-5" aria-hidden="true" />
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
