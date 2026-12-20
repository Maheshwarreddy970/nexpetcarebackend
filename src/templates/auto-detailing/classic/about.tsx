import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";

export default function About({ page, settings }: RenderProps) {
  return (
    <main id="content" className="bg-[#edf0ea]">
      {sectionOrder(page).map((key) => {
        const intro = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(intro)) return null;
        return (
          <section
            key={key}
            className={cn(
              "mx-auto grid min-h-96 max-w-7xl gap-14 px-6 py-24 sm:px-12 lg:grid-cols-2",
              intro.styles.section,
            )}
          >
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[.22em]">
                {settings.name}
              </p>
              <Heading
                className={cn(
                  "text-6xl font-semibold tracking-tight",
                  intro.styles.heading,
                )}
              >
                {intro.fields.heading}
              </Heading>
              <p
                className={cn(
                  "mt-8 max-w-xl whitespace-pre-line text-xl leading-9 text-[#45564c]",
                  intro.styles.body,
                )}
              >
                {intro.fields.body}
              </p>
            </div>
            {intro.fields.image && (
              <img
                alt=""
                src={intro.fields.image}
                className={cn(
                  "w-full rounded-2xl object-cover",
                  intro.styles.image,
                )}
              />
            )}
          </section>
        );
      })}
    </main>
  );
}
