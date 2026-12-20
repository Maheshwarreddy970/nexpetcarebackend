import { platformHost } from "@/lib/platform";
import { TenantFrame } from "@/components/tenant-frame";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageInfo, siteLinks, templateFor } from "@/lib/catalog";
import { blankPage, reserved, slugPattern } from "@/lib/model";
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
    const parent = platformHost();
    if (host.endsWith(`.${parent}`)) id = host.slice(0, -(parent.length + 1));
    else id = (await publishedDomain(host)) ?? undefined;
  }
  if (
    !id ||
    id.length > 63 ||
    !slugPattern.test(id) ||
    reserved.has(id) ||
    (pages?.length ?? 0) > 2 ||
    (pages?.length === 2 && pages[0] !== "blog")
  )
    notFound();
  if (pages?.[0] === "home") notFound();
  const slug = pages?.[1] || pages?.[0] || "home";
  const site = await publishedSite(id);
  if (!site) notFound();
  if (host) {
    const parent = platformHost();
    if (host !== site.domain && host !== `${site.id}.${parent}`) notFound();
  }
  const template = templateFor(site.industry, site.template);
  if (!template) notFound();
  const base = tenant ? `/${site.id}` : "";
  const links = siteLinks(site, template, base);
  if (slug === "blog" && pages?.length === 1) {
    const posts = Object.entries(site.custom)
      .filter(([, item]) => item.kind === "post" && item.page.enabled)
      .sort(([, a], [, b]) => b.createdAt.localeCompare(a.createdAt));
    if (!posts.length) notFound();
    function Blog() {
      return (
        <main id="content" className="mx-auto max-w-4xl px-6 py-20">
          <h1 className="mb-12 text-6xl font-semibold tracking-tight">Blog</h1>
          {posts.map(([key, item]) => (
            <article key={key} className="border-t border-black/15 py-8">
              <time dateTime={item.createdAt} className="text-sm text-muted">
                {new Date(item.createdAt).toLocaleDateString("en-US", {
                  dateStyle: "long",
                  timeZone: "UTC",
                })}
              </time>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                <a className="hover:underline" href={`${base}/blog/${key}`}>
                  {item.page.title} ↗
                </a>
              </h2>
              <p className="mt-3">{item.page.description}</p>
            </article>
          ))}
        </main>
      );
    }
    return {
      site,
      page: {
        ...blankPage("Blog"),
        description: `News and articles from ${site.settings.name}`,
      },
      Page: Blog,
      links,
      base,
      slug,
    };
  }
  const info = pageInfo(site, template, slug);
  if (!info?.data.enabled || info.post !== (pages?.length === 2)) notFound();
  return {
    site,
    page: info.data,
    Page: info.entry.Component,
    links,
    base,
    slug: info.path.slice(1) || "home",
  };
}
export async function websiteMetadata(
  params: Parameters<typeof loadWebsite>[0],
): Promise<Metadata> {
  const { site, page, slug } = await loadWebsite(params);
  const platform = platformHost();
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
      siteId={site.id}
      Page={Page}
      page={page}
      settings={site.settings}
      base={base}
      links={links}
      current={current}
    />
  );
}
