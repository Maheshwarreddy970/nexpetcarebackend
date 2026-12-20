import type { ComponentType, CSSProperties } from "react";
import type { RenderProps } from "@/lib/model";

export function TenantFrame({
  Page,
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
  return (
    <div
      className="tenant-site flex min-h-dvh flex-col bg-[#f7f8f3] text-[#18231e]"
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
                className="underline-offset-4 hover:underline"
              >
                {link.title}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="flex-1">
        <Page settings={settings} page={page} links={links} base={base} />
      </div>
      <footer className="bg-[#101714] text-white">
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
