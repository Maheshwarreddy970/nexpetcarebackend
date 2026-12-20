import { templates } from "@/templates/registry.generated";

export { templates };
export function templateFor(industry: string, slug: string) {
  return templates.find(
    (entry) => entry.industry === industry && entry.slug === slug,
  );
}
export function getPage(template: (typeof templates)[number], slug: string) {
  return Object.hasOwn(template.pages, slug) ? template.pages[slug] : undefined;
}
