import {
  blocks,
  sectionKind,
  sectionOrder,
  siteLink,
  visible,
  type RenderProps,
  type PageData,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export function isBlock(page: PageData, id: string) {
  return Object.hasOwn(blocks, sectionKind(page, id));
}
export function Block({
  page,
  id,
  base,
  links,
}: Pick<RenderProps, "base" | "page" | "links"> & { id: string }) {
  const block = page.sections[id];
  if (!visible(block)) return null;
  const { fields: f, styles: s } = block;
  const kind = sectionKind(page, id);
  const href = siteLink(base, f["button-link"] || "");
  const action =
    f["button-text"] &&
    href &&
    (!href.startsWith("/") || links.some((l) => l.href === href)) ? (
      <a
        href={href}
        className={cn(
          "mt-7 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-zinc-950",
          s.button,
        )}
      >
        {f["button-text"]}
      </a>
    ) : null;
  const image = (
    <img
      src={f.image || "/assets/ridge.webp"}
      alt={f.alt || ""}
      className={cn("w-full object-cover", s.image)}
    />
  );
  const Heading =
    sectionOrder(page).find((key) => visible(page.sections[key])) === id
      ? "h1"
      : "h2";
  const heading = f.heading && (
    <Heading
      className={cn(
        "text-4xl font-semibold leading-[1.04] tracking-[-.05em] sm:text-5xl",
        kind === "block-cover" && "text-6xl sm:text-8xl",
        s.heading,
      )}
    >
      {f.heading}
    </Heading>
  );
  const body = f.body && (
    <p
      className={cn(
        "mt-5 whitespace-pre-line text-lg leading-relaxed opacity-80",
        s.body,
      )}
    >
      {f.body}
    </p>
  );
  const bg = f["background-color"] || undefined;
  if (kind === "block-image")
    return (
      <figure id={id} className={cn("mx-auto max-w-7xl px-6 py-10", s.section)}>
        {image}
        {f.caption && (
          <figcaption className={cn("mt-3 text-center text-sm", s.body)}>
            {f.caption}
          </figcaption>
        )}
      </figure>
    );
  if (kind === "block-faq")
    return (
      <details
        id={id}
        className={cn(
          "mx-auto max-w-3xl border-b border-black/15 px-6 py-7",
          s.section,
        )}
      >
        <summary
          className={cn("cursor-pointer text-xl font-medium", s.heading)}
        >
          {f.heading}
        </summary>
        {body}
      </details>
    );
  if (kind === "block-cover")
    return (
      <section
        id={id}
        className={cn(
          "relative isolate grid min-h-[38rem] items-center overflow-hidden bg-zinc-900 px-7 py-20 text-white sm:px-16",
          s.section,
        )}
        style={{ backgroundColor: bg }}
      >
        {(f.image || !bg) && (
          <img
            src={f.image || "/assets/ridge.webp"}
            alt=""
            className={cn(
              "absolute inset-0 -z-10 size-full object-cover opacity-65",
              s.image,
            )}
          />
        )}
        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-3xl">
            {f.eyebrow && (
              <p className="mb-5 text-xs font-semibold uppercase tracking-[.2em]">
                {f.eyebrow}
              </p>
            )}
            {heading}
            {body}
            {action}
          </div>
        </div>
      </section>
    );
  const split = kind === "block-split";
  return (
    <section
      id={id}
      className={cn(
        "px-6 py-16 sm:py-24",
        kind === "block-action"
          ? "bg-zinc-950 text-center text-white"
          : "bg-white text-zinc-900",
        s.section,
      )}
      style={{ backgroundColor: bg }}
    >
      <div
        className={cn(
          "mx-auto max-w-3xl",
          split && "grid max-w-6xl items-center gap-10 md:grid-cols-2",
        )}
      >
        {split && image}
        <div>
          {heading}
          {body}
          {action}
        </div>
      </div>
    </section>
  );
}
export function CustomPageView({ page, base, links }: RenderProps) {
  return (
    <main id="content">
      {sectionOrder(page).map((id) => (
        <Block key={id} id={id} page={page} base={base} links={links} />
      ))}
    </main>
  );
}
