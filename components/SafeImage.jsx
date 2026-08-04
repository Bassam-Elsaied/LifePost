"use client";

import { useState } from "react";
import Image from "next/image";

import { shouldOptimizeImage } from "@/lib/images";

/**
 * next/image that degrades to a fallback instead of a broken image when the
 * source can't be loaded, and that skips the optimizer for hosts we don't
 * control so a hostile or picky upstream can't break the page.
 */
export default function SafeImage({ src, alt = "", fallback = null, ...props }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback;

  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={!shouldOptimizeImage(src)}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
