import { Block, isBlock } from "@/components/blocks";
import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";
export default function About({ page, settings, base, links }: RenderProps) {
  return (
    <main id="content">
      {sectionOrder(page).map((key) => {
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        const data = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(data)) return null;
        return (
          <section
            key={key}
            id={key}
            className={cn(
              "mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-12 md:grid-cols-2",
              data.styles.section,
            )}
          >
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[.16em]">
                {settings.name}
              </p>
              <Heading
                className={cn(
                  "text-6xl font-semibold leading-none tracking-[-.06em] lg:text-8xl",
                  data.styles.heading,
                )}
              >
                {data.fields.heading}
              </Heading>
              <p
                className={cn(
                  "mt-7 max-w-md whitespace-pre-line text-lg leading-relaxed text-zinc-600",
                  data.styles.body,
                )}
              >
                {data.fields.body}
              </p>
            </div>
            <img
              className={cn(
                "aspect-square w-full rounded-xl object-cover",
                data.styles.image,
              )}
              src={data.fields.image || "/assets/wash.webp"}
              alt=""
            />
          </section>
        );
      })}
    </main>
  );
}
