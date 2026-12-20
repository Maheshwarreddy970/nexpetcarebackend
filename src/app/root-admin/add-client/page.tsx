import { slugValue } from "@/lib/model";
import { ClientAccess } from "@/components/client-access";
import Link from "next/link";
import { SignIn, SignOut } from "@/components/auth-forms";
import { Onboarding } from "@/components/onboarding";
import { Shell } from "@/components/shell";
import { isRoot } from "@/lib/auth";
import { templates } from "@/lib/catalog";
import { listSites } from "@/lib/store";

export default async function AddClient({
  searchParams,
}: {
  searchParams: Promise<{ after?: string }>;
}) {
  if (!(await isRoot())) {
    const demo =
      process.env.NODE_ENV === "development" &&
      !process.env.ROOT_ADMIN_PASSWORD &&
      !process.env.FIREBASE_PROJECT_ID &&
      !process.env.GOOGLE_APPLICATION_CREDENTIALS &&
      !process.env.FIRESTORE_EMULATOR_HOST;
    return (
      <Shell badge="Root admin">
        <SignIn demo={demo} />
      </Shell>
    );
  }
  const after = slugValue.safeParse((await searchParams).after).data;
  const sites = await listSites(after);
  const choices = templates.map((t) => ({
    industry: t.industry,
    slug: t.slug,
    label: t.seed.label,
    description: t.seed.description,
    count: Object.keys(t.pages).length,
  }));
  return (
    <Shell badge="Root admin" top={<SignOut />}>
      <p className="eyebrow">Client setup</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        Add a client
      </h1>
      <p className="mb-7 mt-3 text-muted">
        Choose a starting layout or build from a blank canvas.
      </p>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Onboarding choices={choices} />
        <aside className="panel">
          <h2 className="font-semibold">Existing websites</h2>
          {sites.length ? (
            <ul className="mt-3 divide-y divide-line">
              {sites.slice(0, 25).map((site) => (
                <li key={site.id}>
                  <Link
                    className="block py-3 text-sm font-medium hover:underline"
                    href={`/dashboard/${site.industry}/${site.id}`}
                  >
                    {site.settings.name} ↗
                    <span className="block font-normal text-muted">
                      /{site.id}
                    </span>
                  </Link>
                  <Link
                    className="mb-2 block text-xs text-muted hover:underline"
                    href={`/dashboard/${site.industry}/${site.id}/edit/home/json`}
                  >
                    Edit home JSON
                  </Link>
                  <ClientAccess
                    id={site.id}
                    industry={site.industry}
                    revision={site.revision}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">
              No sites yet. Your first site will appear here.
            </p>
          )}
          <div className="mt-3 flex justify-between gap-3 text-sm text-action">
            {after && <Link href="/root-admin/add-client">First page</Link>}
            {sites.length > 25 && (
              <Link href={`/root-admin/add-client?after=${sites[24].id}`}>
                More sites →
              </Link>
            )}
          </div>
        </aside>
      </div>
    </Shell>
  );
}
