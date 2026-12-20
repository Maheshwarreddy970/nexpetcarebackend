import Link from "next/link";
import { Brand } from "@/components/shell";

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <Brand />
        <Link href="/root-admin/add-client" className="button-light">
          Root admin <span aria-hidden>↗</span>
        </Link>
      </header>
      <main className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:px-12 lg:pt-20">
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#17241c] px-7 py-20 text-white sm:px-14 lg:px-20 lg:py-28">
          <div
            aria-hidden
            className="absolute -bottom-44 -right-44 -z-10 hidden size-[43rem] rounded-full border-[82px] border-[#c9f28b]/80 lg:block"
          />
          <div
            aria-hidden
            className="absolute -bottom-25 -right-25 -z-10 hidden size-[29rem] rounded-full border border-white/45 lg:block"
          />
          <p className="text-xs font-semibold uppercase tracking-[.27em] text-lime">
            The client website workspace
          </p>
          <h1 className="mt-7 max-w-[9ch] text-6xl font-semibold leading-[.92] tracking-[-.075em] sm:text-8xl lg:text-9xl">
            Build it.
            <br />
            Own it.
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-white/75 sm:text-lg">
            Launch independent client sites from reusable templates. Edit the
            content, publish on your terms, and connect your own domain.
          </p>
          <Link
            className="mt-9 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink hover:bg-white"
            href="/root-admin/add-client"
          >
            Open the workspace ↗
          </Link>
        </section>
        <div className="mt-5 grid divide-y divide-line overflow-hidden rounded-[1.4rem] border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            [
              "01",
              "Start with a template",
              "Get a complete starting site without rebuilding every page.",
            ],
            [
              "02",
              "Edit what matters",
              "Change words, images and style without moving boxes on a canvas.",
            ],
            [
              "03",
              "Make it yours",
              "Publish intentionally and give each site its own address.",
            ],
          ].map(([id, title, text]) => (
            <section key={id} className="px-6 py-7">
              <p className="eyebrow">{id}</p>
              <h2 className="mt-2 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
