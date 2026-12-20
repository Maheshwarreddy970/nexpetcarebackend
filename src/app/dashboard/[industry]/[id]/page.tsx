import { notFound } from "next/navigation";
import { SignIn, SignOut } from "@/components/auth-forms";
import { Shell } from "@/components/shell";
import { DashboardPanel } from "@/components/dashboard-panel";
import { dashboard } from "@/lib/dashboard";
import { templates } from "@/lib/catalog";
import { reconcilePage } from "@/lib/model";

export default async function Dashboard({
  params,
}: {
  params: Promise<{ industry: string; id: string }>;
}) {
  const { industry, id } = await params;
  const { site, editing, root, base, template } = await dashboard(industry, id);
  if (!template) notFound();
  if (!editing)
    return (
      <Shell>
        <SignIn owner={{ industry, id }} />
      </Shell>
    );
  const pages = Object.keys(template.pages).map((slug) => {
    const page = reconcilePage(
      template,
      slug,
      site.templates[template.slug]?.pages[slug],
    );
    return { slug, title: page.title, enabled: page.enabled };
  });
  const choices = templates
    .filter((t) => t.industry === industry)
    .map((t) => ({
      slug: t.slug,
      label: t.seed.label,
      description: t.seed.description,
      pageCount: Object.keys(t.pages).length,
    }));
  return (
    <Shell
      badge={root ? "Root admin" : "Client workspace"}
      top={
        <div className="flex flex-wrap items-center gap-2">
          {root && (
            <a className="button-light" href="/root-admin/add-client">
              All clients
            </a>
          )}
          <a
            className="button-light"
            href={`/${id}`}
            target="_blank"
            rel="noreferrer"
          >
            View website ↗
          </a>
          <SignOut owner={root ? undefined : { industry, id }} />
        </div>
      }
    >
      <p className="eyebrow">Website dashboard</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        {site.settings.name}
      </h1>
      <p className="mb-7 mt-3 text-muted">
        Manage pages, template, contact details and your domain.
      </p>
      <DashboardPanel
        id={id}
        industry={industry}
        root={root}
        active={site.template}
        revision={site.revision}
        settings={site.settings}
        domain={site.domain}
        pages={pages}
        base={base}
        templates={choices}
      />
    </Shell>
  );
}
