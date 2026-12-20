import { Block, isBlock } from "@/components/blocks";
import {
  type RenderProps,
  sectionKind,
  sectionOrder,
  siteLink,
  visible,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Home({ page, base, links }: RenderProps) {
  return (
    <main id="content">
      {sectionOrder(page).map((id) => {
        if (isBlock(page, id))
          return (
            <Block key={id} id={id} page={page} links={links} base={base} />
          );
        const block = page.sections[id],
          kind = sectionKind(page, id);
        if (!visible(block)) return null;
        const { fields: f, styles: s } = block;
        const hero = kind === "hero",
          story = kind === "story",
          contact = kind === "contact";
        const Heading = id === "hero" ? "h1" : "h2";
        const href = siteLink(base, f["button-link"] || "");
        return (
          <section
            id={id}
            key={id}
            style={{ backgroundColor: f["background-color"] || undefined }}
            className={cn(
              "relative isolate overflow-hidden px-6 py-20 sm:px-14 lg:py-28",
              hero && "flex min-h-[650px] items-end bg-zinc-950 text-white",
              contact && "bg-zinc-950 text-center text-white",
              story && "bg-zinc-100",
              s.section,
            )}
          >
            {hero && (
              <>
                <img
                  className={cn(
                    "absolute inset-0 -z-20 size-full object-cover object-[68%_50%]",
                    s.image,
                  )}
                  src={f.image || "/assets/drive.webp"}
                  alt=""
                />
                <div
                  className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/40 to-black/5"
                  style={{
                    backgroundColor: f["background-color"]
                      ? `${f["background-color"]}66`
                      : undefined,
                  }}
                />
              </>
            )}
            <div
              className={cn(
                "mx-auto w-full max-w-6xl",
                !hero && !contact && "grid items-center gap-10 md:grid-cols-2",
              )}
            >
              <div
                className={cn(
                  hero && "max-w-[40rem]",
                  contact && "mx-auto max-w-3xl",
                )}
              >
                {f.eyebrow && (
                  <p className="mb-7 flex items-center gap-3 text-xs font-semibold tracking-[.16em]">
                    <span className="h-[2px] w-8 bg-[var(--accent)]" />
                    {f.eyebrow}
                  </p>
                )}
                <Heading
                  className={cn(
                    "text-5xl font-semibold leading-[.98] tracking-[-.06em] lg:text-6xl",
                    hero &&
                      "max-w-[12ch] text-6xl sm:text-[5.5rem] lg:text-[6.25rem]",
                    s.heading,
                  )}
                >
                  {f.heading}
                </Heading>
                {(hero || contact) && (
                  <p
                    className={cn(
                      "mt-6 max-w-md whitespace-pre-line text-lg leading-relaxed text-white/85",
                      contact && "mx-auto",
                      s.body,
                    )}
                  >
                    {f.body}
                  </p>
                )}
                {f["button-text"] &&
                  href &&
                  (!href.startsWith("/") ||
                    links.some((link) => link.href === href)) && (
                    <a
                      href={href}
                      className={cn(
                        "mt-8 inline-flex items-center gap-5 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white",
                        (hero || contact) && "bg-[var(--accent)] text-zinc-950",
                        s.button,
                      )}
                    >
                      {f["button-text"]} <span aria-hidden>↗</span>
                    </a>
                  )}
              </div>
              {!hero && !contact && (
                <div>
                  <p
                    className={cn(
                      "whitespace-pre-line text-lg leading-relaxed text-zinc-600",
                      s.body,
                    )}
                  >
                    {f.body}
                  </p>
                  {story && (
                    <img
                      alt=""
                      src={f.image || "/assets/wash.webp"}
                      loading="lazy"
                      className={cn(
                        "mt-6 aspect-video w-full rounded-xl object-cover",
                        s.image,
                      )}
                    />
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}
