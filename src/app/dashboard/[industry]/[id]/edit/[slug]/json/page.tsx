import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { JsonEditor } from "@/components/page-editor";
import { dashboard } from "@/lib/dashboard";
import { getPage } from "@/lib/catalog";
import { reconcilePage } from "@/lib/model";

export default async function RawPage({
  params,
}: {
  params: Promise<{ industry: string; id: string; slug: string }>;
}) {
  const { industry, id, slug } = await params;
  const { site, template, root, base } = await dashboard(industry, id);
  if (!root) notFound();
  const entry = getPage(template, slug);
  if (!entry) notFound();
  const page = reconcilePage(
    template,
    slug,
    site.templates[template.slug]?.pages[slug],
  );
  return (
    <Shell badge="Root access only">
      <h1 className="mb-5 text-4xl font-semibold tracking-tight">
        {page.title} JSON
      </h1>
      <JsonEditor
        id={id}
        industry={industry}
        template={template.slug}
        slug={slug}
        revision={site.revision}
        initial={page}
        base={base}
        publicHref={`/${id}${slug === "home" ? "" : `/${slug}`}`}
        definition={entry.definition}
      />
    </Shell>
  );
}
