import { EyeIcon } from "lucide-react";
import { after } from "next/server";

import { client } from "@/sanity/lib/client";
import { UPDATE_STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-clint";
import Ping from "./Ping";

export default async function View({ id }) {
  const { views: totalViews } = await client
    .withConfig({ useCdn: false })
    .fetch(UPDATE_STARTUP_VIEWS_QUERY, { id });

  after(
    async () =>
      await writeClient
        .patch(id)
        .set({ views: totalViews + 1 })
        .commit()
  );

  return (
    <div className="view-container">
      <div className="absolute -top-2 -right-2">
        <Ping />
      </div>

      <p className="view-text inline-flex items-center gap-2">
        <EyeIcon className="size-4" aria-hidden="true" />
        <span className="font-black">{totalViews}</span>
        <span>{totalViews === 1 ? "view" : "views"}</span>
      </p>
    </div>
  );
}
