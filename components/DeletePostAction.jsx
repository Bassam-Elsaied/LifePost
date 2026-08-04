"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import Spinner from "./Spinner";
import { useToast } from "@/hooks/use-toast";
import { deleteStartup } from "@/lib/actions";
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
 * Owner-only delete control rendered on a post card. Kept separate from the
 * card so the card itself stays a server component.
 */
export default function DeletePostAction({ id, title }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  const confirmDelete = () => {
    startTransition(async () => {
      const result = await deleteStartup(id);

      if (result?.status === "SUCCESS") {
        toast({
          title: "Post deleted",
          description: `"${title}" has been removed.`,
          variant: "success",
        });
        setOpen(false);
        router.refresh();
        return;
      }

      toast({
        title: "Couldn't delete the post",
        description: result?.error || "Please try again.",
        variant: "destructive",
      });
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={(next) => !isPending && setOpen(next)}>
      <AlertDialogTrigger
        aria-label={`Delete ${title}`}
        className="inline-flex size-10 items-center justify-center rounded-full border-[3px] border-black bg-white text-destructive shadow-nb transition-colors hover:bg-destructive hover:text-white active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this post?</AlertDialogTitle>
          <AlertDialogDescription>
            &ldquo;{title}&rdquo; will be permanently removed, along with its
            view count. This can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Keep post</AlertDialogCancel>

          <button
            type="button"
            onClick={confirmDelete}
            disabled={isPending}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border-[3px] border-black bg-destructive px-6 font-bold text-white shadow-nb nb-press disabled:cursor-wait disabled:opacity-70 sm:min-w-[11rem]"
          >
            {isPending ? (
              <Spinner label="Deleting post" />
            ) : (
              <Trash2 className="size-4" aria-hidden="true" />
            )}
            {isPending ? "Deleting…" : "Delete post"}
          </button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
