import Form from "next/form";
import { Search } from "lucide-react";

import ResetBtn from "./ResetBtn";

export default function SearchBar({ search }) {
  return (
    <Form action="/" role="search" className="search-form">
      <label htmlFor="search" className="sr-only">
        Search posts
      </label>
      <input
        id="search"
        name="search"
        type="search"
        defaultValue={search}
        placeholder="Search posts"
        autoComplete="off"
        className="search-input [&::-webkit-search-cancel-button]:hidden"
      />

      <div className="flex shrink-0 gap-2">
        {search && <ResetBtn />}
        <button type="submit" className="search-btn" aria-label="Search">
          <Search className="size-5" aria-hidden="true" />
        </button>
      </div>
    </Form>
  );
}
