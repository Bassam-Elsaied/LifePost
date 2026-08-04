"use client";

import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";

import Spinner from "./Spinner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/**
 * Deliberately a plain submit button rather than `AlertDialogAction`: the
 * action variant closes the dialog on click, which would unmount the form
 * mid-submit and lose the pending state.
 */
function ConfirmDelete() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border-[3px] border-black bg-destructive px-6 font-bold text-white shadow-nb nb-press disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? (
        <Spinner label="Deleting post" />
      ) : (
        <Trash2 className="size-4" aria-hidden="true" />
      )}
      {pending ? "Deleting…" : "Delete post"}
    </button>
  );
}

export default function DeletePostButton({ action, title }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="inline-flex w-full flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 font-bold text-destructive shadow-nb nb-press transition-colors hover:bg-destructive hover:text-white">
        <Trash2 className="size-5" aria-hidden="true" />
        Delete post
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this post?</AlertDialogTitle>
          <AlertDialogDescription>
            &ldquo;{title}&rdquo; will be permanently removed, along with its view
            count. This can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Keep post</AlertDialogCancel>
          <form action={action} className="sm:min-w-[11rem]">
            <ConfirmDelete />
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
