import { SignIn } from "@/components/auth-forms";
import { DashboardPanel } from "@/components/dashboard-panel";
import { dashboard } from "@/lib/dashboard";
import { sitePages, siteLinks, templates } from "@/lib/catalog";
import { listInquiries } from "@/lib/store";

export default async function Dashboard({
  params,
}: {
  params: Promise<{ industry: string; id: string }>;
}) {
  const { industry, id } = await params;
  const { site, editing, template, base } = await dashboard(industry, id);
  if (!editing)
    return (
      <main className="grid min-h-dvh place-items-center px-5">
        <div className="w-full max-w-md">
          <SignIn name={site.settings.name} owner={{ industry, id }} />
        </div>
      </main>
    );
  const pages = sitePages(site, template).map(
    ({ slug, data, draft, custom, post, path }) => ({
      slug,
      title: data.title,
      enabled: data.enabled,
      draft: !!site.drafts?.[draft],
      page: site.drafts?.[draft] ?? data,
      custom,
      post,
      path,
    }),
  );
  const choices = templates
    .filter((t) => t.industry === industry)
    .map((t) => ({
      slug: t.slug,
      label: t.seed.label,
      description: t.seed.description,
      pageCount: Object.keys(t.pages).length,
    }));
  return (
    <DashboardPanel
      id={id}
      industry={industry}
      active={site.template}
      revision={site.revision}
      settings={site.settings}
      domain={site.domain}
      pages={pages}
      base={base}
      templates={choices}
      links={siteLinks(site, template, `/${id}`)}
      inquiries={await listInquiries(id)}
    />
  );
}
