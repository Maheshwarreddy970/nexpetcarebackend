import { Block, isBlock } from "@/components/blocks";
import { InquiryForm } from "@/components/inquiry-form";
import { type RenderProps, sectionOrder, visible } from "@/lib/model";
import { cn } from "@/lib/utils";
export default function Contact({
  page,
  settings,
  base,
  links,
  siteId,
}: RenderProps) {
  return (
    <main id="content">
      {sectionOrder(page).map((key) => {
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        const intro = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(intro)) return null;
        return (
          <section
            key={key}
            id={key}
            className={cn(
              "mx-auto grid max-w-7xl items-start gap-12 px-6 py-20 sm:px-12 md:grid-cols-[1.2fr_1fr]",
              intro.styles.section,
            )}
          >
            <div>
              <Heading
                className={cn(
                  "text-5xl font-semibold leading-none tracking-[-.06em] lg:text-7xl",
                  intro.styles.heading,
                )}
              >
                {intro.fields.heading}
              </Heading>
              <p
                className={cn(
                  "mt-6 max-w-md whitespace-pre-line text-lg leading-relaxed opacity-75",
                  intro.styles.body,
                )}
              >
                {intro.fields.body}
              </p>
              <address className="mt-8 space-y-3 not-italic">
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
            </div>
            <InquiryForm id={siteId} />
          </section>
        );
      })}
    </main>
  );
}
