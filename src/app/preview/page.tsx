import { notFound } from "next/navigation";
import { templates, getPage } from "@/lib/catalog";
import { starterPage, pagePath } from "@/lib/model";
import { PageEditor } from "@/components/page-editor";
export const metadata = {
  title: "Editor playground",
  robots: { index: false },
};
export default async function Playground({
  searchParams,
}: {
  searchParams: Promise<{
    template?: string;
    page?: string;
    industry?: string;
  }>;
}) {
  const params = await searchParams;
  const template = templates.find(
    (t) =>
      t.slug === (params.template || "alpine") &&
      (!params.industry || params.industry === t.industry),
  );
  const slug = params.page || "home";
  const entry = template && getPage(template, slug);
  if (!template || !entry) notFound();
  const page = starterPage(template, slug);
  const pages = Object.keys(template.pages).map((key) => ({
    slug: key,
    title: starterPage(template, key).title,
  }));
  return (
    <PageEditor
      demo
      id="preview"
      industry={template.industry}
      template={template.slug}
      slug={slug}
      base="/"
      revision={0}
      definition={entry.definition}
      initial={page}
      live={page}
      hasDraft={false}
      publicHref={`/preview${pagePath(slug)}`}
      pages={pages}
      settings={{
        name:
          template.slug === "alpine"
            ? "Wayfare"
            : template.slug === "craft"
              ? "Fieldwork"
              : "Forma Auto",
        logo: "",
        address: "",
        phone: "",
        email: "",
        accent: "#e4fa83",
      }}
      links={pages
        .filter((p) => starterPage(template, p.slug).enabled)
        .map((p) => ({ title: p.title, href: `/preview${pagePath(p.slug)}` }))}
    />
  );
}
