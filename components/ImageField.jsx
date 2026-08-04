"use client";

import { useRef, useState } from "react";
import { ImagePlus, Link2, Trash2, Upload } from "lucide-react";

import Spinner from "./Spinner";
import {
  ACCEPTED_IMAGE_HINT,
  ACCEPTED_IMAGE_TYPES,
  validateImageFile,
} from "@/lib/imageConstants";

const MODES = [
  { id: "upload", label: "Upload", Icon: Upload },
  { id: "url", label: "Paste a link", Icon: Link2 },
];

/**
 * Cover image picker that resolves to a plain url either way, so the server
 * action and its zod schema keep working unchanged.
 */
export default function ImageField({
  name = "link",
  defaultValue = "",
  error,
  onErrorClear,
}) {
  const inputRef = useRef(null);
  // Editing an existing post starts on the link tab, since the cover is
  // already a url and swapping tabs would look like it had been cleared.
  const [mode, setMode] = useState(defaultValue ? "url" : "upload");
  const [value, setValue] = useState(defaultValue);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [localError, setLocalError] = useState("");
  const [previewFailed, setPreviewFailed] = useState(false);

  const setUrl = (url) => {
    setValue(url);
    setPreviewFailed(false);
    setLocalError("");
    onErrorClear?.();
  };

  const uploadFile = async (file) => {
    const validation = validateImageFile(file);

    if (!validation.ok) {
      setLocalError(validation.error);
      return;
    }

    setLocalError("");
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setLocalError(data?.error || "Failed to upload the image.");
        return;
      }

      setUrl(data.url);
    } catch (uploadError) {
      console.error("Cover upload failed:", uploadError);
      setLocalError("Something went wrong while uploading. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const clear = () => {
    setValue("");
    setPreviewFailed(false);
    setLocalError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const message = localError || (Array.isArray(error) ? error[0] : error);

  return (
    <div>
      <span className="startup-form_label">Cover image</span>

      {/* The value the form actually submits, whichever mode produced it. */}
      <input type="hidden" name={name} value={value} readOnly />

      <div className="mt-3 flex gap-2" role="tablist" aria-label="Cover image source">
        {MODES.map((item) => {
          const isActive = mode === item.id;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setMode(item.id)}
              className={`inline-flex items-center gap-2 rounded-full border-[3px] border-black px-4 py-2 text-sm font-bold transition-colors ${
                isActive
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-white-100"
              }`}
            >
              <item.Icon className="size-4" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      {mode === "upload" ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            uploadFile(event.dataTransfer.files?.[0]);
          }}
          className={`mt-3 rounded-[20px] border-[3px] border-dashed p-6 text-center transition-colors ${
            isDragging ? "border-primary bg-primary-50" : "border-black/30"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            className="sr-only"
            onChange={(event) => {
              uploadFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />

          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl border-[3px] border-black bg-secondary shadow-nb">
            <ImagePlus className="size-6" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white px-5 py-2.5 font-bold shadow-nb nb-press transition-colors hover:bg-white-100 disabled:cursor-wait disabled:opacity-60"
          >
            {isUploading ? (
              <Spinner label="Uploading image" />
            ) : (
              <Upload className="size-4" aria-hidden="true" />
            )}
            {isUploading ? "Uploading…" : "Choose a file"}
          </button>

          <p className="mt-3 text-sm text-black-300">
            Drag and drop an image here, or browse. {ACCEPTED_IMAGE_HINT}
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <label htmlFor="cover-url" className="sr-only">
            Image URL
          </label>
          <input
            id="cover-url"
            type="url"
            inputMode="url"
            value={value}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com/cover.png"
            className="startup-form_input !mt-0 w-full"
            aria-invalid={Boolean(message)}
          />
          <p className="ml-5 mt-2 text-sm text-black-300">
            A direct link to an image. It becomes your post&apos;s cover.
          </p>
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="mt-4 flex items-center gap-4 rounded-[20px] border-[3px] border-black bg-white-100 p-3">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border-[2px] border-black bg-white">
            {previewFailed ? (
              <span className="flex h-full items-center justify-center text-xs font-semibold text-black-300">
                No preview
              </span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={value}
                alt=""
                className="size-full object-cover"
                onError={() => setPreviewFailed(true)}
                onLoad={() => setPreviewFailed(false)}
              />
            )}
          </div>

          <p className="min-w-0 flex-1 break-all text-sm text-black-100">
            {value}
          </p>

          <button
            type="button"
            onClick={clear}
            aria-label="Remove cover image"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white text-destructive transition-colors hover:bg-destructive hover:text-white"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {message && (
        <p role="alert" className="startup-form_error">
          {message}
        </p>
      )}
    </div>
  );
}
