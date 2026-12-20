import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Services({ page }: RenderProps) {
  const intro = page.sections.intro;
  return (
    <main id="content" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-12">
      {sectionOrder(page).map((key) => {
        const data = page.sections[key];
        if (!visible(data)) return null;
        if (key === "intro")
          return (
            <section
              key={key}
              className={cn("max-w-2xl", intro.styles.section)}
            >
              <h1
                className={cn(
                  "text-6xl font-semibold tracking-tight",
                  intro.styles.heading,
                )}
              >
                {intro.fields.heading}
              </h1>
              <p
                className={cn(
                  "mt-6 whitespace-pre-line text-xl leading-8",
                  intro.styles.body,
                )}
              >
                {intro.fields.body}
              </p>
            </section>
          );
        return (
          <section
            key={key}
            className={cn(
              "mt-5 max-w-4xl rounded-2xl border border-black/10 bg-white p-8",
              data.styles.section,
            )}
          >
            <h2 className={cn("text-2xl font-semibold", data.styles.heading)}>
              {data.fields.heading}
            </h2>
            <p
              className={cn(
                "mt-4 whitespace-pre-line leading-7 text-[#45564c]",
                data.styles.body,
              )}
            >
              {data.fields.body}
            </p>
          </section>
        );
      })}
    </main>
  );
}
