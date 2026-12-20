import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Shell } from "@/components/shell";
import { PageEditor } from "@/components/page-editor";
import { dashboard } from "@/lib/dashboard";
import { getPage } from "@/lib/catalog";
import { reconcilePage } from "@/lib/model";

export default async function EditPage({
  params,
}: {
  params: Promise<{ industry: string; id: string; slug: string }>;
}) {
  const { industry, id, slug } = await params;
  const { site, template, editing, root, base } = await dashboard(industry, id);
  if (!editing) redirect(base);
  const entry = getPage(template, slug);
  if (!entry) notFound();
  const page = reconcilePage(
    template,
    slug,
    site.templates[template.slug]?.pages[slug],
  );
  return (
    <Shell
      badge="Page editor"
      top={
        <div className="flex gap-2">
          <Link href={base} className="button-light">
            ← Dashboard
          </Link>
          {root && (
            <Link
              href={`${base}/edit/${slug}/json`}
              className="button-light"
            >
              Page JSON
            </Link>
          )}
        </div>
      }
    >
      <p className="eyebrow">
        {site.settings.name} / {template.seed.label}
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        {page.title}
      </h1>
      <nav aria-label="Template pages" className="my-5 flex flex-wrap gap-2">
        {Object.keys(template.pages).map((key) => (
          <a
            className={key === slug ? "button" : "button-light"}
            href={`${base}/edit/${key}`}
            key={key}
            aria-current={key === slug ? "page" : undefined}
          >
            {
              reconcilePage(
                template,
                key,
                site.templates[template.slug]?.pages[key],
              ).title
            }
          </a>
        ))}
      </nav>
      <PageEditor
        id={id}
        industry={industry}
        template={template.slug}
        slug={slug}
        revision={site.revision}
        initial={page}
        base={base}
        publicHref={`/${id}${slug === "home" ? "" : `/${slug}`}`}
        definition={entry.definition}
        settings={site.settings}
        links={Object.keys(template.pages)
          .filter(
            (key) =>
              reconcilePage(
                template,
                key,
                site.templates[template.slug]?.pages[key],
              ).enabled,
          )
          .map((key) => ({
            title: reconcilePage(
              template,
              key,
              site.templates[template.slug]?.pages[key],
            ).title,
            href: `/${id}${key === "home" ? "" : `/${key}`}`,
          }))}
      />
    </Shell>
  );
}
