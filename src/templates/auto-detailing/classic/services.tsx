import { Block, isBlock } from "@/components/blocks";
import {
  type RenderProps,
  sectionKind,
  sectionOrder,
  visible,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Services({ page, links, base }: RenderProps) {
  return (
    <main id="content">
      {sectionOrder(page).map((key) => {
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        const data = page.sections[key];
        if (!visible(data)) return null;
        const intro = sectionKind(page, key) === "intro",
          Heading = key === "intro" ? "h1" : "h2";
        return (
          <section
            key={key}
            id={key}
            className={cn(
              "relative isolate border-b border-black/10 px-6 py-12 sm:px-14",
              intro && "bg-zinc-950 py-24 text-white",
              data.styles.section,
            )}
          >
            {intro && (
              <img
                src="/assets/exterior.webp"
                className="absolute inset-0 -z-10 size-full object-cover opacity-40"
                alt=""
              />
            )}
            <div
              className={cn(
                "mx-auto max-w-6xl",
                !intro && "grid gap-4 md:grid-cols-2",
              )}
            >
              <Heading
                className={cn(
                  "text-3xl font-semibold tracking-[-.05em]",
                  intro && "max-w-[13ch] text-6xl leading-none sm:text-8xl",
                  data.styles.heading,
                )}
              >
                {data.fields.heading}
              </Heading>
              <p
                className={cn(
                  "max-w-lg whitespace-pre-line text-lg leading-relaxed opacity-80",
                  intro && "mt-6",
                  data.styles.body,
                )}
              >
                {data.fields.body}
              </p>
            </div>
          </section>
        );
      })}
    </main>
  );
}
