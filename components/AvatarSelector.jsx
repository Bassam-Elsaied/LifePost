"use client";

import { useRef, useState } from "react";
import { Check, ImagePlus, Upload } from "lucide-react";

import SafeImage from "./SafeImage";
import Spinner from "./Spinner";
import {
  ACCEPTED_IMAGE_HINT,
  ACCEPTED_IMAGE_TYPES,
  validateImageFile,
} from "@/lib/imageConstants";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PRESET_AVATARS = [
  "/avatar01.jpg",
  "/avatar02.png",
  "/avatar03.jpg",
  "/avatar04.png",
  "/avatar05.jpg",
];

export default function AvatarSelector({
  open,
  onOpenChange,
  onSelect,
  onUpload,
  current,
  isBusy = false,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  // The user's existing picture stays in the grid so they can back out of a
  // change without losing it.
  const avatars = current
    ? [current, ...PRESET_AVATARS.filter((avatar) => avatar !== current)]
    : PRESET_AVATARS;

  const handleFile = (file) => {
    if (!file) return;

    const validation = validateImageFile(file);

    if (!validation.ok) {
      setLocalError(validation.error);
      return;
    }

    setLocalError("");
    onUpload(file);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (isBusy) return;
        setLocalError("");
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Change your photo</DialogTitle>
          <DialogDescription>
            Upload your own picture, or pick one of ours. It updates everywhere
            your posts appear.
          </DialogDescription>
        </DialogHeader>

        {/* Upload */}
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            handleFile(event.dataTransfer.files?.[0]);
          }}
          className={`rounded-2xl border-[3px] border-dashed p-5 text-center transition-colors ${
            isDragging ? "border-primary bg-primary-50" : "border-black/30"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            className="sr-only"
            onChange={(event) => {
              handleFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />

          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl border-[3px] border-black bg-secondary shadow-nb">
            <ImagePlus className="size-6" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isBusy}
            className="inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white px-5 py-2.5 font-bold shadow-nb nb-press transition-colors hover:bg-white-100 disabled:cursor-wait disabled:opacity-60"
          >
            {isBusy ? (
              <Spinner label="Uploading your photo" />
            ) : (
              <Upload className="size-4" aria-hidden="true" />
            )}
            {isBusy ? "Uploading…" : "Choose a file"}
          </button>

          <p className="mt-3 text-xs text-black-300">
            Drag and drop here, or browse. {ACCEPTED_IMAGE_HINT}
          </p>

          {localError && (
            <p role="alert" className="mt-3 text-sm font-semibold text-destructive">
              {localError}
            </p>
          )}
        </div>

        {/* Presets */}
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-black-300">
            Or pick a preset
          </p>

          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4">
            {avatars.map((avatar, index) => {
              const isCurrent = avatar === current;

              return (
                <li key={`${avatar}-${index}`}>
                  <button
                    type="button"
                    onClick={() => onSelect(avatar)}
                    disabled={isBusy}
                    aria-label={
                      isCurrent
                        ? "Keep current avatar"
                        : `Select avatar ${index + 1}`
                    }
                    aria-current={isCurrent || undefined}
                    className="group relative block aspect-square w-full overflow-hidden rounded-full border-[3px] border-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                  >
                    <SafeImage
                      src={avatar}
                      fill
                      sizes="96px"
                      className="object-cover"
                      fallback={
                        <span className="flex size-full items-center justify-center bg-primary-50 text-xs font-bold text-primary">
                          N/A
                        </span>
                      }
                    />

                    {isCurrent && (
                      <span className="absolute bottom-0 right-0 flex size-6 items-center justify-center rounded-full border-2 border-black bg-secondary">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
