import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { JsonEditor } from "@/components/page-editor";
import { dashboard } from "@/lib/dashboard";
import { pageInfo } from "@/lib/catalog";

export default async function RawPage({
  params,
}: {
  params: Promise<{ industry: string; id: string; slug: string }>;
}) {
  const { industry, id, slug } = await params;
  const { site, template, root, base } = await dashboard(industry, id);
  if (!root) notFound();
  const info = pageInfo(site, template, slug);
  if (!info) notFound();
  const { entry, data: page } = info;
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
