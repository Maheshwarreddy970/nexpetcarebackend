import type { ComponentType, CSSProperties } from "react";
import type { RenderProps } from "@/lib/model";

export function TenantFrame({
  Page,
  siteId,
  settings,
  page,
  links,
  base,
  preview = false,
  current,
}: RenderProps & {
  Page: ComponentType<RenderProps>;
  preview?: boolean;
  current?: string;
}) {
  // Explicit editor styles should win over responsive template defaults.
  const styledPage = {
    ...page,
    sections: Object.fromEntries(
      Object.entries(page.sections).map(([id, section]) => [
        id,
        {
          ...section,
          styles: Object.fromEntries(
            Object.entries(section.styles).map(([target, style]) => [
              target,
              style
                ?.split(/\s+/)
                .filter(Boolean)
                .map((token) => `${token}!`)
                .join(" "),
            ]),
          ),
        },
      ]),
    ),
  };
  return (
    <div
      data-heading-font={settings.headingFont}
      data-header={settings.headerTone}
      className="tenant-site flex min-h-dvh flex-col bg-white text-zinc-950"
      style={{ "--accent": settings.accent } as CSSProperties}
    >
      {!preview && (
        <a href="#content" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
      )}
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 sm:px-12">
          <a
            href={base || "/"}
            className="flex items-center gap-3 text-lg font-bold tracking-tight"
          >
            {settings.logo && (
              <img
                alt=""
                src={settings.logo}
                className="max-h-12 max-w-36 object-contain"
              />
            )}
            {settings.name}
          </a>
          <nav
            aria-label="Main navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={current === link.href ? "page" : undefined}
                className="text-zinc-600 underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-zinc-950"
              >
                {link.title}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="flex-1">
        <Page
          siteId={preview ? undefined : siteId}
          settings={settings}
          page={styledPage}
          links={links}
          base={base}
        />
      </div>
      <footer className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 sm:px-12">
          <div>
            <p className="text-xl font-semibold">{settings.name}</p>
            <address className="mt-3 space-y-2 not-italic text-white/70">
              {settings.address && (
                <p className="whitespace-pre-line">{settings.address}</p>
              )}
              {settings.email && (
                <a
                  className="block hover:underline"
                  href={`mailto:${settings.email}`}
                >
                  {settings.email}
                </a>
              )}
              {settings.phone && (
                <a
                  className="block hover:underline"
                  href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                >
                  {settings.phone}
                </a>
              )}
            </address>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-start gap-5 text-sm text-white/80 sm:justify-end"
          >
            {links.map((link) => (
              <a key={link.href} href={link.href} className="hover:underline">
                {link.title}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
