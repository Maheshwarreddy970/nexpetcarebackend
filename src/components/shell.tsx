import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex w-fit items-center gap-2.5 font-bold tracking-tight"
    >
      <span
        className="grid size-8 place-items-center rounded-[.6rem] bg-ink text-xs text-lime"
        aria-hidden
      >
        OW
      </span>{" "}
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
          <div className="flex items-center gap-4">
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
