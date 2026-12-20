import "server-only";
import { unstable_cache, revalidateTag } from "next/cache";
import { readDomain, readSite } from "@/lib/store";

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
        templates,
        domain: domain?.verified ? domain.host : null,
      };
    },
    ["ownable-site-v1", id],
    { tags: [`site:${id}`], revalidate: 300 },
  )();
}
export function publishedDomain(host: string) {
  return unstable_cache(() => readDomain(host), ["ownable-domain-v1", host], {
    tags: [`domain:${host}`],
    revalidate: 300,
  })();
}
export function invalidateSite(id: string, ...hosts: (string | undefined)[]) {
  revalidateTag(`site:${id}`, { expire: 0 });
  for (const host of new Set(hosts.filter(Boolean)))
    revalidateTag(`domain:${host}`, { expire: 0 });
}
