import { Mountain } from "lucide-react";
import { Block, isBlock } from "@/components/blocks";
import {
  type RenderProps,
  sectionKind,
  sectionOrder,
  siteLink,
  visible,
} from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Alpine({ page, base, links, settings }: RenderProps) {
  return (
    <main id="content" className="bg-[#f9f8f2] text-[#21281c]">
      {sectionOrder(page).map((id) => {
        if (isBlock(page, id))
          return (
            <Block key={id} id={id} page={page} links={links} base={base} />
          );
        const block = page.sections[id],
          kind = sectionKind(page, id);
        if (!visible(block)) return null;
        const { fields: f, styles: s } = block;
        if (kind === "hero")
          return (
            <section
              key={id}
              id={id}
              className={cn(
                "relative isolate flex min-h-[710px] items-center overflow-hidden bg-black px-7 py-20 text-white sm:px-16",
                s.section,
              )}
            >
              <img
                alt=""
                className={cn(
                  "absolute inset-0 -z-20 size-full object-cover",
                  s.image,
                )}
                src={f.image || "/assets/ridge.webp"}
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/50 via-black/10 to-transparent" />
              <div className="mx-auto w-full max-w-6xl">
                <div className="mb-6 flex items-center gap-3 text-sm uppercase tracking-[.18em]">
                  <Mountain size={24} />
                  {f.eyebrow}
                </div>
                <h1
                  className={cn(
                    "font-serif text-7xl leading-none tracking-[-.06em] md:text-[8.5rem]",
                    s.heading,
                  )}
                >
                  {f.heading}
                </h1>
                <p
                  className={cn(
                    "mt-5 max-w-md whitespace-pre-line text-xl",
                    s.body,
                  )}
                >
                  {f.body}
                </p>
                {f["button-link"] && f["button-text"] && (
                  <a
                    className={cn(
                      "mt-8 inline-flex items-center gap-6 rounded-full bg-white px-6 py-3.5 font-medium text-black",
                      s.button,
                    )}
                    href={siteLink(base, f["button-link"])}
                  >
                    {f["button-text"]} ↗
                  </a>
                )}
              </div>
            </section>
          );
        return (
          <section
            key={id}
            id={id}
            className={cn(
              "mx-auto grid max-w-7xl items-center gap-10 px-8 py-16 md:grid-cols-2",
              s.section,
            )}
          >
            {kind !== "contact" && (
              <img
                alt=""
                className={cn(
                  "aspect-[4/3] w-full object-cover",
                  kind === "journal" && "md:order-last",
                  s.image,
                )}
                src={
                  f.image ||
                  (kind === "trips" ? "/assets/lake.webp" : "/assets/road.webp")
                }
              />
            )}
            <div>
              <h2
                className={cn("font-serif text-5xl tracking-tight", s.heading)}
              >
                {f.heading}
              </h2>
              <p
                className={cn(
                  "mt-6 whitespace-pre-line text-lg leading-8",
                  s.body,
                )}
              >
                {f.body}
              </p>
              {kind === "contact" && settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className={cn("underline", s.button)}
                >
                  {settings.email}
                </a>
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}
