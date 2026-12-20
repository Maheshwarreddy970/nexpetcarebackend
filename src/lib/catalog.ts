import { templates as registered } from "@/templates/registry.generated";
import { CustomPageView } from "@/components/blocks";
import {
  blankPage,
  draftKey,
  pagePath,
  reconcilePage,
  type Site,
  type Template,
} from "./model";

// A blank layout is available to every industry without copying route files.
const industries = [...new Set(registered.map((t) => t.industry))];
const blanks: Template[] = industries
  .filter(
    (industry) =>
      !registered.some((t) => t.industry === industry && t.slug === "blank"),
  )
  .map((industry) => ({
    industry,
    slug: "blank",
    seed: {
      label: "Blank canvas",
      description: "Start with an empty home page and add your own sections.",
      pages: { home: { ...blankPage("Home"), enabled: true } },
    },
    pages: {
      home: { Component: CustomPageView, definition: { sections: {} } },
    },
  }));
export const templates = [...registered, ...blanks];
export function templateFor(industry: string, slug: string) {
  return templates.find(
    (entry) => entry.industry === industry && entry.slug === slug,
  );
}
export function getPage(template: Template, slug: string) {
  return Object.hasOwn(template.pages, slug) ? template.pages[slug] : undefined;
}
type Content = Pick<Site, "templates" | "custom">;
export function pageInfo(site: Content, template: Template, slug: string) {
  const custom =
    site.custom && Object.hasOwn(site.custom, slug)
      ? site.custom[slug]
      : undefined;
  const post = custom?.kind === "post";
  const spec: Template = custom
    ? {
        ...template,
        pages: {
          [slug]: { Component: CustomPageView, definition: { sections: {} } },
        },
        seed: {
          ...template.seed,
          pages: { [slug]: blankPage(custom.page.title) },
        },
      }
    : template;
  const entry = getPage(spec, slug);
  if (!entry) return;
  return {
    slug,
    post,
    custom: !!custom,
    entry,
    spec,
    path: pagePath(slug, post),
    draft: draftKey(template.slug, slug, !!custom),
    data: reconcilePage(
      spec,
      slug,
      custom?.page ?? site.templates[template.slug]?.pages[slug],
    ),
  };
}
export function sitePages(site: Content, template: Template) {
  return [
    ...new Set([
      ...Object.keys(template.pages),
      ...Object.keys(site.custom ?? {}),
    ]),
  ].flatMap((slug) => {
    const info = pageInfo(site, template, slug);
    return info ? [info] : [];
  });
}
export function siteLinks(site: Content, template: Template, base: string) {
  const pages = sitePages(site, template).filter((p) => p.data.enabled);
  const links = pages
    .filter((p) => !p.post)
    .map((p) => ({ title: p.data.title, href: base + p.path || "/" }));
  if (pages.some((p) => p.post))
    links.push({ title: "Blog", href: `${base}/blog` });
  return links;
}
