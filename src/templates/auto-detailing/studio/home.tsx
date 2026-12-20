import { Block, isBlock } from "@/components/blocks";
import {
  type RenderProps,
  sectionKind,
  sectionOrder,
  siteLink,
  visible,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Home({ page, settings, base, links }: RenderProps) {
  return (
    <main id="content" className="bg-[#fffdf6] text-[#27201d]">
      {sectionOrder(page).map((key) => {
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        const block = page.sections[key],
          kind = sectionKind(page, key);
        if (!visible(block)) return null;
        if (kind === "hero") {
          const Heading = key === "hero" ? "h1" : "h2";
          const target = block.fields["button-link"];
          const href =
            target &&
            (!target.startsWith("/") ||
              links.some((link) => link.href === siteLink(base, target))) &&
            (target !== "#contact" || visible(page.sections.contact))
              ? siteLink(base, target)
              : "";
          return (
            <section
              key={key}
              id={key}
              style={{
                backgroundColor: block.fields["background-color"] || undefined,
              }}
              className={cn(
                "mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-12",
                block.styles.section,
              )}
            >
              <p className="mb-5 text-xs font-bold tracking-[.26em]">
                {block.fields.eyebrow}
              </p>
              <Heading
                className={cn(
                  "max-w-5xl font-serif text-6xl leading-[.95] tracking-tight md:text-9xl",
                  block.styles.heading,
                )}
              >
                {block.fields.heading}
              </Heading>
              <p
                className={cn(
                  "mt-8 max-w-lg whitespace-pre-line text-xl leading-8",
                  block.styles.body,
                )}
              >
                {block.fields.body}
              </p>
              {href && block.fields["button-text"] && (
                <a
                  href={href}
                  className={cn(
                    "mt-7 w-fit rounded-md bg-[#27201d] px-6 py-3 font-medium text-white",
                    block.styles.button,
                  )}
                >
                  {block.fields["button-text"]} ↗
                </a>
              )}
              {
                <img
                  alt={settings.name}
                  src={block.fields.image || "/assets/studio.webp"}
                  className={cn(
                    "mt-12 aspect-video w-full rounded-lg object-cover",
                    block.styles.image,
                  )}
                />
              }
            </section>
          );
        }
        return (
          <section
            key={key}
            id={key}
            className={cn(
              "border-t border-black/10 px-6 py-20 text-center sm:px-12",
              block.styles.section,
            )}
          >
            <h2 className={cn("font-serif text-4xl", block.styles.heading)}>
              {block.fields.heading}
            </h2>
            <p
              className={cn(
                "my-4 whitespace-pre-line text-lg",
                block.styles.body,
              )}
            >
              {block.fields.body}
            </p>
            {settings.email && (
              <a
                className={cn("underline", block.styles.button)}
                href={`mailto:${settings.email}`}
              >
                {settings.email}
              </a>
            )}
          </section>
        );
      })}
    </main>
  );
}
