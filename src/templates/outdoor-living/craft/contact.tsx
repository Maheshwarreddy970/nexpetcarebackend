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
    <main id="content" className="bg-[#eae5d8]">
      {sectionOrder(page).map((key) => {
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        if (isBlock(page, key))
          return (
            <Block key={key} id={key} page={page} links={links} base={base} />
          );
        const data = page.sections[key],
          Heading = key === "intro" ? "h1" : "h2";
        if (!visible(data)) return null;
        return (
          <section
            id={key}
            key={key}
            className={cn(
              "mx-auto max-w-6xl px-6 py-20 sm:px-12",
              data.styles.section,
            )}
          >
            <Heading
              className={cn(
                "max-w-xl font-serif text-6xl",
                data.styles.heading,
              )}
            >
              {data.fields.heading}
            </Heading>
            <p
              className={cn(
                "my-6 max-w-xl whitespace-pre-line text-lg leading-8",
                data.styles.body,
              )}
            >
              {data.fields.body}
            </p>
            <address className="space-y-2 not-italic">
              {settings.email && (
                <a
                  className={cn("block underline", data.styles.button)}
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
              {settings.address && <p>{settings.address}</p>}
            </address>
            <div className="mt-8 max-w-xl">
              <InquiryForm id={siteId} />
            </div>
          </section>
        );
      })}
    </main>
  );
}
