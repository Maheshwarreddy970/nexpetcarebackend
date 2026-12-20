import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { canEdit, isRoot } from "@/lib/auth";
import { templateFor } from "@/lib/catalog";
import { slugValue } from "@/lib/model";
import { readSite } from "@/lib/store";

export const dashboard = cache(async (industry: string, id: string) => {
  if (
    !slugValue.safeParse(id).success ||
    !slugValue.safeParse(industry).success
  )
    notFound();
  const site = await readSite(id);
  if (!site || site.industry !== industry) notFound();
  const editing = await canEdit(site);
  const root = editing && (await isRoot());
  const template = templateFor(industry, site.template);
  if (!template) notFound();
  return {
    site,
    template,
    editing,
    root,
    base: `/dashboard/${industry}/${id}`,
  };
});
