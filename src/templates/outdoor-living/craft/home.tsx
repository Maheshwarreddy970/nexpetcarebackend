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
    <main id="content" className="bg-[#f8f5ed] text-[#2d3226]">
      {sectionOrder(page).map((key) => {
        const data = page.sections[key],
          kind = sectionKind(page, key);
        if (!visible(data)) return null;
        const hero = kind === "hero",
          Heading = key === "hero" ? "h1" : "h2";
        const target = data.fields["button-link"];
        const href =
          target &&
          (!target.startsWith("/") ||
            links.some((link) => link.href === siteLink(base, target)))
            ? siteLink(base, target)
            : "";
        return (
          <section
            key={key}
            className={cn(
              "border-b border-black/10",
              hero && "bg-[#eae5d8]",
              kind === "estimate" && "bg-[#384235] text-white",
              data.styles.section,
            )}
            style={{
              backgroundColor: data.fields["background-color"] || undefined,
            }}
          >
            <div
              className={cn(
                "mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-12",
                hero && "lg:grid-cols-[1fr_.9fr] lg:py-28",
                kind === "projects" && "md:grid-cols-2",
              )}
            >
              <div>
                {data.fields.eyebrow && (
                  <p className="mb-6 text-xs font-bold tracking-[.26em]">
                    {data.fields.eyebrow}
                  </p>
                )}
                <Heading
                  className={cn(
                    "max-w-xl font-serif text-5xl leading-[1.02] tracking-tight",
                    hero && "sm:text-7xl",
                    data.styles.heading,
                  )}
                >
                  {data.fields.heading}
                </Heading>
                <p
                  className={cn(
                    "mt-5 max-w-lg whitespace-pre-line text-lg leading-8 opacity-85",
                    data.styles.body,
                  )}
                >
                  {data.fields.body}
                </p>
                {href && data.fields["button-text"] && (
                  <a
                    className={cn(
                      "mt-7 inline-flex rounded-md bg-[#ede6d3] px-5 py-3 font-semibold text-[#2d3226]",
                      hero && "bg-[#384235] text-white",
                      data.styles.button,
                    )}
                    href={href}
                  >
                    {data.fields["button-text"]} ↗
                  </a>
                )}
              </div>
              {data.fields.image ? (
                <img
                  alt={hero ? settings.name : ""}
                  src={data.fields.image}
                  className={cn(
                    "aspect-[5/4] w-full rounded-lg object-cover",
                    data.styles.image,
                  )}
                />
              ) : (
                (hero || kind === "projects") && (
                  <div
                    aria-hidden
                    className="relative aspect-[5/4] overflow-hidden rounded-lg bg-[#b6aa90]"
                  >
                    <div className="absolute inset-x-7 bottom-0 top-12 -skew-y-12 border-[14px] border-[#ece3cf] bg-[#59634e]" />
                    <div className="absolute inset-x-0 bottom-0 h-1/4 bg-[#564c3a]" />
                    <div className="absolute right-5 top-5 text-xs font-bold tracking-[.2em]">
                      01 / OUTDOORS
                    </div>
                  </div>
                )
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}
