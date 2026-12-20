import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";
export default function Projects({ page }: RenderProps) {
  return (
    <main
      id="content"
      className="mx-auto max-w-7xl space-y-5 px-6 py-16 sm:px-12"
    >
      {sectionOrder(page).map((key) => {
        const block = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(block)) return null;
        return (
          <section
            key={key}
            className={cn(
              "grid items-center gap-6 rounded-lg border border-black/10 bg-[#f8f5ed] p-8",
              block.fields.image && "md:grid-cols-2",
              block.styles.section,
            )}
          >
            <div>
              <Heading
                className={cn("font-serif text-4xl", block.styles.heading)}
              >
                {block.fields.heading}
              </Heading>
              <p
                className={cn(
                  "mt-4 whitespace-pre-line text-lg leading-7",
                  block.styles.body,
                )}
              >
                {block.fields.body}
              </p>
            </div>
            {block.fields.image && (
              <img
                src={block.fields.image}
                alt=""
                className={cn(
                  "aspect-video w-full rounded object-cover",
                  block.styles.image,
                )}
              />
            )}
          </section>
        );
      })}
    </main>
  );
}
