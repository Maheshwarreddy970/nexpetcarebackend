import {
  type RenderProps,
  sectionKind,
  sectionOrder,
  siteLink,
  visible,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Home({ page, settings, base, links }: RenderProps) {
  const cta = (url: string) =>
    url &&
    (!url.startsWith("/") ||
      links.some((link) => link.href === siteLink(base, url)))
      ? siteLink(base, url)
      : "";
  return (
    <main id="content">
      {sectionOrder(page).map((id) => {
        const block = page.sections[id],
          kind = sectionKind(page, id);
        if (!visible(block)) return null;
        if (kind === "hero") {
          const Heading = id === "hero" ? "h1" : "h2";
          return (
            <section
              key={id}
              id={id}
              style={{
                backgroundColor: block.fields["background-color"] || undefined,
              }}
              className={cn(
                "overflow-hidden bg-[#101714] text-white",
                block.styles.section,
              )}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:px-12 lg:grid-cols-[1.15fr_1fr] lg:py-36">
                <div>
                  <p className="mb-6 text-xs font-semibold tracking-[.28em] text-[var(--accent)]">
                    {block.fields.eyebrow}
                  </p>
                  <Heading
                    className={cn(
                      "max-w-xl text-6xl font-semibold leading-[.95] tracking-tight md:text-8xl",
                      block.styles.heading,
                    )}
                  >
                    {block.fields.heading}
                  </Heading>
                  <p
                    className={cn(
                      "mt-7 max-w-md text-lg leading-8 text-white/70",
                      block.styles.body,
                    )}
                  >
                    {block.fields.body}
                  </p>
                  {cta(block.fields["button-link"]) &&
                    block.fields["button-text"] && (
                      <a
                        className={cn(
                          "mt-9 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-[#101714]",
                          block.styles.button,
                        )}
                        href={cta(block.fields["button-link"])}
                      >
                        {block.fields["button-text"]} ↗
                      </a>
                    )}
                </div>
                {block.fields.image ? (
                  <img
                    alt={settings.name}
                    src={block.fields.image}
                    className={cn(
                      "aspect-square w-full rounded-[2rem] object-cover",
                      block.styles.image,
                    )}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="relative hidden aspect-square overflow-hidden rounded-[2rem] border border-white/15 bg-[#18231e] lg:block"
                  >
                    <div className="absolute -right-28 -top-32 size-[34rem] rounded-full border-[65px] border-[var(--accent)] opacity-75" />
                    <div className="absolute -bottom-36 -left-28 size-[29rem] rounded-full border-[55px] border-white/25" />
                    <div className="absolute bottom-8 left-8 text-xs tracking-[.32em] text-white/70">
                      FINISH / 01
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        }
        return (
          <section
            key={id}
            id={id}
            className={cn(
              "border-b border-black/10",
              kind === "story" ? "bg-[#e9ede7]" : "bg-white",
              block.styles.section,
            )}
          >
            <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:px-12 md:grid-cols-2">
              <h2
                className={cn(
                  "max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl",
                  block.styles.heading,
                )}
              >
                {block.fields.heading}
              </h2>
              <div>
                <p
                  className={cn(
                    "max-w-lg whitespace-pre-line text-lg leading-8 text-[#45564c]",
                    block.styles.body,
                  )}
                >
                  {block.fields.body}
                </p>
                {block.fields.image && (
                  <img
                    alt=""
                    src={block.fields.image}
                    className={cn(
                      "mt-5 w-full rounded-2xl object-cover",
                      block.styles.image,
                    )}
                  />
                )}
                {cta(block.fields["button-link"] || "") &&
                  block.fields["button-text"] && (
                    <a
                      className={cn(
                        "mt-6 inline-flex rounded-full bg-[#101714] px-5 py-3 text-sm font-semibold text-white",
                        block.styles.button,
                      )}
                      href={cta(block.fields["button-link"])}
                    >
                      {block.fields["button-text"]} ↗
                    </a>
                  )}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
