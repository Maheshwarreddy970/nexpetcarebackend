import Link from "next/link";
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-6 py-20">
      <p className="eyebrow">404 / Not found</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        This page isn’t available.
      </h1>
      <p className="mt-4 text-muted">
        The address may have changed, or the website owner hasn’t published this
        page.
      </p>
      <Link className="button-light mt-7 w-fit" href="/">
        Return to home
      </Link>
    </main>
  );
}
