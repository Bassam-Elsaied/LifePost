import { LogOut } from "lucide-react";

import { handleSignOut } from "@/app/actions/authActions";

export default function SignOutDialog() {
  return (
    <form action={handleSignOut}>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-4 py-2 font-bold shadow-nb nb-press transition-colors hover:bg-white-100 max-sm:px-2.5"
      >
        <LogOut className="size-5" aria-hidden="true" />
        <span className="max-sm:sr-only">Sign Out</span>
      </button>
    </form>
  );
}
