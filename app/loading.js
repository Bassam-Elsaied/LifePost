export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="green_container min-h-screen gap-6"
    >
      <div className="relative animate-float">
        <div className="flex size-24 items-center justify-center rounded-3xl border-[5px] border-black bg-secondary shadow-nb-lg">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-12 text-black"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
        </div>
      </div>

      <p className="text-30-extrabold uppercase tracking-wide">Loading</p>

      <div className="flex gap-2" aria-hidden="true">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="size-3 animate-bounce rounded-full border-2 border-black bg-white"
          />
        ))}
      </div>

      <span className="sr-only">Loading LifePost, please wait.</span>
    </div>
  );
}
