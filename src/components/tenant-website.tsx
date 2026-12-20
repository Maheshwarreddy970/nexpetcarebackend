import { TenantFrame } from "@/components/tenant-frame";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, templateFor } from "@/lib/catalog";
import { humanize, reconcilePage, reserved, slugPattern } from "@/lib/model";
import { publishedDomain, publishedSite } from "@/lib/published";

export async function loadWebsite({
  tenant,
  host,
  pages,
}: {
  tenant?: string;
  host?: string;
  pages?: string[];
}) {
  let id = tenant;
  if (host) {
    const parent = (process.env.NEXT_PUBLIC_APP_DOMAIN || "localhost")
      .toLowerCase()
      .replace(/:\d+$/, "");
    if (host.endsWith(`.${parent}`)) id = host.slice(0, -(parent.length + 1));
    else id = (await publishedDomain(host)) ?? undefined;
  }
  if (
    !id ||
    id.length > 63 ||
    !slugPattern.test(id) ||
    reserved.has(id) ||
    (pages?.length ?? 0) > 1
  )
    notFound();
  if (pages?.[0] === "home") notFound();
  const slug = pages?.[0] || "home";
  const site = await publishedSite(id);
  if (!site) notFound();
  if (host) {
    const parent = (process.env.NEXT_PUBLIC_APP_DOMAIN || "localhost")
      .toLowerCase()
      .replace(/:\d+$/, "");
    if (host !== site.domain && host !== `${site.id}.${parent}`) notFound();
  }
  const template = templateFor(site.industry, site.template);
  if (!template) notFound();
  const pageModule = getPage(template, slug);
  if (!pageModule) notFound();
  const getData = (key: string) =>
    reconcilePage(template, key, site.templates[template.slug]?.pages[key]);
  const page = getData(slug);
  if (!page.enabled) notFound();
  const base = tenant ? `/${site.id}` : "";
  const links = Object.keys(template.pages)
    .filter((key) => getData(key).enabled)
    .map((key) => ({
      title: getData(key).title || humanize(key),
      href: key === "home" ? base || "/" : `${base}/${key}`,
    }));
  return { site, page, Page: pageModule.Component, links, base, slug };
}
export async function websiteMetadata(
  params: Parameters<typeof loadWebsite>[0],
): Promise<Metadata> {
  const { site, page, slug } = await loadWebsite(params);
  const platform = process.env.NEXT_PUBLIC_APP_DOMAIN;
  const host = site.domain || params.host || platform;
  const canonical =
    host && !host.endsWith("localhost") && !host.startsWith("localhost:")
      ? "https://" +
        host +
        (!site.domain && !params.host ? `/${site.id}` : "") +
        (slug === "home" ? "" : `/${slug}`)
      : undefined;
  const title =
    slug === "home"
      ? site.settings.name
      : `${page.title} | ${site.settings.name}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description: page.description,
      url: canonical,
      siteName: site.settings.name,
      type: "website",
    },
  };
}
export async function TenantWebsite(params: Parameters<typeof loadWebsite>[0]) {
  const { site, page, Page, links, base, slug } = await loadWebsite(params);
  const current = slug === "home" ? base || "/" : `${base}/${slug}`;
  return (
    <TenantFrame
      Page={Page}
      page={page}
      settings={site.settings}
      base={base}
      links={links}
      current={current}
    />
  );
}
