import { notFound } from "next/navigation";
import { templates, getPage, sampleSite } from "@/lib/catalog";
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
      {...sampleSite(template)}
    />
  );
}
