"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";

import Spinner from "./Spinner";
import { useToast } from "@/hooks/use-toast";
import { BIO_MAX_LENGTH } from "@/lib/constants";
import { updateBio } from "@/lib/actions";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function EditBioDialog({ bio = "" }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(bio);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  const isOverLimit = value.length > BIO_MAX_LENGTH;

  // Discard unsaved edits whenever the dialog closes.
  const changeOpen = (next) => {
    if (isPending) return;
    if (!next) setValue(bio);
    setOpen(next);
  };

  const save = () => {
    if (isOverLimit) return;

    startTransition(async () => {
      const result = await updateBio(value);

      if (result?.status === "SUCCESS") {
        toast({
          title: "Bio updated",
          description: "Your profile has been saved.",
          variant: "success",
        });
        setOpen(false);
        router.refresh();
        return;
      }

      toast({
        title: "Couldn't save your bio",
        description: result?.error || "Please try again.",
        variant: "destructive",
      });
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => changeOpen(true)}
        className="mx-auto inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-4 py-1.5 text-sm font-bold shadow-nb nb-press transition-colors hover:bg-secondary"
      >
        <Pencil className="size-3.5" aria-hidden="true" />
        {bio ? "Edit bio" : "Add a bio"}
      </button>

      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{bio ? "Edit your bio" : "Add a bio"}</DialogTitle>
            <DialogDescription>
              Tell people what you build. This shows on your profile.
            </DialogDescription>
          </DialogHeader>

          <div>
            <label htmlFor="bio" className="sr-only">
              Bio
            </label>
            <Textarea
              id="bio"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              maxLength={BIO_MAX_LENGTH}
              rows={5}
              placeholder="Building tools for indie makers…"
              className="rounded-2xl border-[3px] border-black p-4 text-base font-medium"
              aria-invalid={isOverLimit}
            />

            <p
              className={`mt-2 text-right text-sm font-semibold tabular-nums ${
                isOverLimit ? "text-destructive" : "text-black-300"
              }`}
            >
              {value.length}/{BIO_MAX_LENGTH}
            </p>
          </div>

          <DialogFooter>
            <button
              type="button"
              onClick={() => changeOpen(false)}
              disabled={isPending}
              className="inline-flex h-11 items-center justify-center rounded-full border-[3px] border-black bg-white px-6 font-bold shadow-nb nb-press hover:bg-white-100 disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={save}
              disabled={isPending || isOverLimit}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border-[3px] border-black bg-primary px-6 font-bold text-white shadow-nb nb-press hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[10rem]"
            >
              {isPending && <Spinner label="Saving your bio" />}
              {isPending ? "Saving…" : "Save bio"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
