import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Branded empty state used wherever a list comes back with nothing in it.
 * Keeps "no results" from looking like a rendering bug.
 */
export default function EmptyState({
  as: Wrapper = "div",
  icon: Icon,
  title,
  description,
  action,
  className,
}) {
  return (
    <Wrapper
      className={cn(
        "col-span-full flex flex-col items-center justify-center rounded-[22px] border-[4px] border-dashed border-black/25 bg-white-100 px-6 py-14 text-center",
        className
      )}
    >
      {Icon && (
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border-[3px] border-black bg-secondary shadow-nb">
          <Icon className="size-8" aria-hidden="true" />
        </div>
      )}

      <p className="text-24-black">{title}</p>

      {description && (
        <p className="mt-2 max-w-sm text-[16px] text-black-100">{description}</p>
      )}

      {action && (
        <Link
          href={action.href}
          className="btn-brand mt-6 inline-flex items-center gap-2 px-6 py-3"
        >
          {action.label}
        </Link>
      )}
    </Wrapper>
  );
}
