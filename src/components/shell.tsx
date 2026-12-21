import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex w-fit items-center gap-2 text-xl font-[680] tracking-[-.05em]"
    >
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
      >
        <path
          fill="var(--color-action)"
          fillRule="evenodd"
          d="M18 1a17 17 0 1 0 0 34 17 17 0 0 0 0-34Zm-7 23c-2-2 .4-6.6 4.1-10.2C19 10 23 8.5 25 11c1.8 2.3-.6 6.5-4.3 10.1C17 24.7 12.8 26 11 24Z"
        />
      </svg>
      OwnableWeb
    </Link>
  );
}
export function Shell({
  children,
  badge = "Studio",
  top,
}: {
  children: React.ReactNode;
  badge?: string;
  top?: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <Brand />
            <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-muted">
              {badge}
            </span>
          </div>
          {top}
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-9 sm:px-10 sm:py-12">
        {children}
      </main>
    </div>
  );
}
