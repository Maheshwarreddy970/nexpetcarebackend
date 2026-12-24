import "server-only";
import { unstable_cache, revalidateTag } from "next/cache";
import { readDomain, readSite, storeScope } from "@/lib/store";

export function publishedSite(id: string) {
  return unstable_cache(
    async () => {
      const site = await readSite(id);
      if (!site) return null;
      const {
        id: slug,
        industry,
        template,
        settings,
        templates,
        domain,
      } = site;
      return {
        id: slug,
        industry,
        template,
        settings,
        templates: { [template]: templates[template] },
        custom: Object.fromEntries(
          Object.entries(site.custom ?? {}).filter(
            ([, item]) => item.page.enabled,
          ),
        ),
        domain: domain?.verified ? domain.host : null,
      };
    },
    ["nexpetcare-site-v2", storeScope(), id],
    { tags: [`site:${id}`], revalidate: 300 },
  )();
}
export function publishedDomain(host: string) {
  return unstable_cache(
    () => readDomain(host),
    ["nexpetcare-domain-v1", storeScope(), host],
    {
      tags: [`domain:${host}`],
      revalidate: 300,
    },
  )();
}
export function invalidateSite(id: string, ...hosts: (string | undefined)[]) {
  revalidateTag(`site:${id}`, { expire: 0 });
  for (const host of new Set(hosts.filter(Boolean)))
    revalidateTag(`domain:${host}`, { expire: 0 });
}
