import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Contact({ page, settings }: RenderProps) {
  return (
    <main id="content" className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12">
      {sectionOrder(page).map((key) => {
        const intro = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(intro)) return null;
        return (
          <section key={key} className={cn("max-w-3xl", intro.styles.section)}>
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
                "mt-6 whitespace-pre-line text-xl leading-8",
                intro.styles.body,
              )}
            >
              {intro.fields.body}
            </p>
            <address className="mt-8 space-y-2 not-italic">
              {settings.email && (
                <a
                  className={cn("block underline", intro.styles.button)}
                  href={`mailto:${settings.email}`}
                >
                  {settings.email}
                </a>
              )}
              {settings.phone && (
                <a
                  className="block underline"
                  href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                >
                  {settings.phone}
                </a>
              )}
              {settings.address && (
                <p className="whitespace-pre-line">{settings.address}</p>
              )}
            </address>
          </section>
        );
      })}
    </main>
  );
}
