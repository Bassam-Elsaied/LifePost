import { X } from "lucide-react";
import Link from "next/link";

export default function ResetBtn() {
  return (
    <Link href="/" className="search-btn" aria-label="Clear search">
      <X className="size-5" aria-hidden="true" />
    </Link>
  );
}
