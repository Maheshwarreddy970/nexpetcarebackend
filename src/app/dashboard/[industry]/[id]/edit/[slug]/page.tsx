import { notFound, redirect } from "next/navigation";
import { PageEditor } from "@/components/page-editor";
import { dashboard } from "@/lib/dashboard";
import { pageInfo, siteLinks, sitePages } from "@/lib/catalog";

export default async function EditPage({
  params,
}: {
  params: Promise<{ industry: string; id: string; slug: string }>;
}) {
  const { industry, id, slug } = await params;
  const { site, template, editing, base } = await dashboard(industry, id);
  if (!editing) redirect(base);
  const info = pageInfo(site, template, slug);
  if (!info) notFound();
  const draft = site.drafts?.[info.draft];
  return (
    <PageEditor
      id={id}
      industry={industry}
      slug={slug}
      template={template.slug}
      base={info.post ? `${base}#blog` : base}
      definition={info.entry.definition}
      revision={site.revision}
      publicHref={`/${id}${info.path}`}
      initial={draft ?? info.data}
      live={info.data}
      hasDraft={!!draft}
      custom={info.custom}
      post={info.post}
      pages={sitePages(site, template).map((p) => ({
        slug: p.slug,
        title: p.data.title,
      }))}
      settings={site.settings}
      links={siteLinks(site, template, `/${id}`)}
    />
  );
}
