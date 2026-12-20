import type { ComponentType } from "react";
import { z } from "zod";

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const slugValue = z.string().max(63).regex(slugPattern);
export const reserved = new Set([
  "api",
  "dashboard",
  "root-admin",
  "tenant-site",
  "www",
  "assets",
  "admin",
  "preview",
]);
export const humanize = (value: string) =>
  value.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 63)
    .replace(/-$/, "");
export const styleOptions = {
  "Text size": [
    "text-sm",
    "text-base",
    "text-lg",
    "text-xl",
    "text-2xl",
    "text-4xl",
    "text-5xl",
  ],
  Weight: [
    "font-normal",
    "font-medium",
    "font-semibold",
    "font-bold",
    "font-extrabold",
  ],
  Font: ["font-sans", "font-serif", "font-mono"],
  Alignment: ["text-left", "text-center", "text-right"],
  "Corner radius": [
    "rounded-none",
    "rounded-md",
    "rounded-xl",
    "rounded-2xl",
    "rounded-full",
  ],
  Shadow: ["shadow-none", "shadow-sm", "shadow-md", "shadow-xl"],
  Border: ["border", "border-0", "border-2"],
  Padding: ["p-0", "p-4", "p-8", "p-12", "p-16"],
  Margin: ["mt-0", "mt-4", "mt-8", "mt-12", "mt-16"],
  Height: ["min-h-0", "min-h-48", "min-h-72", "min-h-96"],
} as const;
export const styleTargets = [
  "section",
  "heading",
  "body",
  "image",
  "button",
] as const;
const allowed = new Set<string>(Object.values(styleOptions).flat());
const style = z
  .string()
  .trim()
  .max(220)
  .refine(
    (s) => !s || s.split(/\s+/).every((c) => allowed.has(c)),
    "Use only the supported style classes.",
  );
export const hex = z.string().regex(/^#[0-9a-f]{6}$/i);
const websiteUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => {
    if (!value) return true;
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "Enter an HTTPS URL.");
const link = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => {
    if (
      /^\/(?!\/)[a-z0-9/-]*$/i.test(value) ||
      /^#[a-z][a-z0-9-]*$/i.test(value)
    )
      return true;
    return websiteUrl.safeParse(value).success;
  }, "Enter an HTTPS link, internal page path, or anchor.");
export const settingsSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    logo: websiteUrl,
    address: z.string().trim().max(400),
    phone: z
      .string()
      .trim()
      .max(40)
      .regex(/^[\d\s()+.\-]*$/),
    email: z.union([z.email().max(254), z.literal("")]),
    accent: hex,
  })
  .strict();
const safeKey = z
  .string()
  .max(60)
  .regex(slugPattern)
  .refine((key) => !["constructor", "prototype"].includes(key));
export const sectionSchema = z
  .object({
    enabled: z.boolean(),
    fields: z.record(safeKey, z.string().max(5000)),
    styles: z.partialRecord(z.enum(styleTargets), style),
  })
  .strict();
export const pageSchema = z
  .object({
    enabled: z.boolean(),
    title: z.string().trim().min(1).max(80),
    description: z.string().trim().max(300),
    sections: z
      .record(safeKey, sectionSchema)
      .refine(
        (s) => Object.keys(s).length <= 100,
        "A page supports up to 100 sections.",
      ),
    order: z.array(safeKey).max(100).optional(),
    instances: z.record(safeKey, safeKey).optional(),
    removed: z.array(safeKey).max(100).optional(),
  })
  .strict();
export type PageData = z.infer<typeof pageSchema>;
export type SectionData = z.infer<typeof sectionSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type FieldType = "text" | "textarea" | "image" | "url" | "color";
export type Definition = {
  title?: string;
  description?: string;
  sections: Record<
    string,
    { label?: string; fields: Record<string, FieldType> }
  >;
};
export type PublicSettings = Settings;
export type RenderProps = {
  settings: PublicSettings;
  page: PageData;
  base: string;
  links: { title: string; href: string }[];
};
type Seed = {
  label: string;
  description: string;
  pages: Record<string, PageData>;
};
export type Template = {
  industry: string;
  slug: string;
  seed: Seed;
  pages: Record<
    string,
    { Component: ComponentType<RenderProps>; definition: Definition }
  >;
};
export type Site = {
  id: string;
  industry: string;
  template: string;
  ownerEmail: string;
  ownerKey: string;
  settings: Settings;
  templates: Record<string, { pages: Record<string, PageData> }>;
  domain: { host: string; token: string; verified: boolean } | null;
  revision: number;
  createdAt: string;
  updatedAt: string;
};
export function definePage(
  file: { default: ComponentType<RenderProps>; definition?: Definition },
  slug: string,
  seed: Seed,
) {
  const data = seed.pages[slug];
  const inferred = Object.fromEntries(
    Object.entries(data?.sections ?? {}).map(([key, section]) => [
      key,
      {
        fields: Object.fromEntries(
          Object.keys(section.fields).map((field) => [
            field,
            /(^|-)image$/.test(field)
              ? "image"
              : /(^|-)link$/.test(field)
                ? "url"
                : /(^|-)color$/.test(field)
                  ? "color"
                  : /^(body|description)$/.test(field)
                    ? "textarea"
                    : "text",
          ]),
        ),
      },
    ]),
  ) as Definition["sections"];
  return {
    Component: file.default,
    definition: file.definition ?? { sections: inferred },
  };
}
export function starterPage(template: Template, slug: string): PageData {
  const initial = template.seed.pages[slug];
  const def = template.pages[slug].definition;
  return {
    enabled: slug === "home" || Boolean(initial?.enabled),
    title: initial?.title ?? def.title ?? humanize(slug),
    description: initial?.description ?? def.description ?? "",
    sections: Object.fromEntries(
      Object.entries(def.sections).map(([key, section]) => {
        const saved = initial?.sections[key];
        return [
          key,
          {
            enabled: saved?.enabled ?? false,
            fields: Object.fromEntries(
              Object.keys(section.fields).map((field) => [
                field,
                saved?.fields[field] ?? "",
              ]),
            ),
            styles: saved?.styles ?? {},
          },
        ];
      }),
    ),
  };
}
export function reconcilePage(
  template: Template,
  slug: string,
  stored?: PageData,
): PageData {
  const initial = starterPage(template, slug);
  if (!stored) return initial;
  const removed = [...new Set(stored.removed ?? [])].filter((key) =>
    Object.hasOwn(initial.sections, key),
  );
  const instances = Object.fromEntries(
    Object.entries(stored.instances ?? {}).filter(
      ([key, kind]) =>
        key.startsWith("copy-") &&
        !Object.hasOwn(initial.sections, key) &&
        Object.hasOwn(initial.sections, kind) &&
        Object.hasOwn(stored.sections, key),
    ),
  );
  const keys = [
    ...Object.keys(initial.sections).filter((key) => !removed.includes(key)),
    ...Object.keys(instances),
  ];
  return {
    ...initial,
    ...stored,
    instances,
    removed,
    order: normalizeOrder(keys, stored.order ?? initial.order),
    enabled: slug === "home" || stored.enabled,
    sections: Object.fromEntries(
      keys.map((key) => {
        const section = initial.sections[instances[key] ?? key];
        const current = stored.sections[key];
        return [
          key,
          {
            enabled: current?.enabled ?? false,
            styles: current?.styles ?? {},
            fields: {
              ...section.fields,
              ...Object.fromEntries(
                Object.keys(section.fields).flatMap((field) =>
                  current?.fields[field] === undefined
                    ? []
                    : [[field, current.fields[field]]],
                ),
              ),
            },
          },
        ];
      }),
    ),
  };
}
export function validatePage(template: Template, slug: string, input: unknown) {
  const parsed = pageSchema.parse(input);
  const page = reconcilePage(template, slug, parsed);
  for (const [key, section] of Object.entries(page.sections)) {
    const spec =
      template.pages[slug].definition.sections[sectionKind(page, key)];
    for (const [field, type] of Object.entries(spec.fields)) {
      const value = section.fields[field];
      if (type === "image") section.fields[field] = websiteUrl.parse(value);
      else if (type === "url") section.fields[field] = link.parse(value);
      else if (type === "color" && value)
        section.fields[field] = hex.parse(value);
    }
  }
  return page;
}
function normalizeOrder(keys: string[], preferred?: string[]) {
  return [
    ...new Set([
      ...(preferred ?? []).filter((key) => keys.includes(key)),
      ...keys,
    ]),
  ];
}
export const sectionOrder = (page: PageData) =>
  normalizeOrder(Object.keys(page.sections), page.order);
export function sectionKind(page: PageData, key: string) {
  return page.instances?.[key] ?? key;
}
export function reorderSection(page: PageData, source: string, target: string) {
  const order = sectionOrder(page),
    from = order.indexOf(source),
    to = order.indexOf(target);
  if (from < 0 || to < 0 || from === to) return page;
  order.splice(from, 1);
  order.splice(to, 0, source);
  return { ...page, order };
}
export function duplicateSection(page: PageData, source: string, id: string) {
  if (
    !Object.hasOwn(page.sections, source) ||
    Object.hasOwn(page.sections, id) ||
    !safeKey.safeParse(id).success ||
    !id.startsWith("copy-") ||
    sectionOrder(page).length >= 100
  )
    return page;
  const order = sectionOrder(page);
  order.splice(order.indexOf(source) + 1, 0, id);
  return {
    ...page,
    order,
    instances: { ...page.instances, [id]: sectionKind(page, source) },
    sections: {
      ...page.sections,
      [id]: structuredClone(page.sections[source]),
    },
  };
}
export function removeSection(page: PageData, key: string) {
  if (!Object.hasOwn(page.sections, key)) return page;
  const sections = { ...page.sections },
    instances = { ...page.instances };
  const removed = Object.hasOwn(instances, key)
    ? (page.removed ?? [])
    : [...new Set([...(page.removed ?? []), key])];
  delete sections[key];
  delete instances[key];
  return {
    ...page,
    sections,
    instances,
    removed,
    order: sectionOrder(page).filter((id) => id !== key),
  };
}
export function restoreSection(
  page: PageData,
  key: string,
  definition: Definition,
): PageData {
  if (
    !page.removed?.includes(key) ||
    !Object.hasOwn(definition.sections, key) ||
    Object.hasOwn(page.sections, key) ||
    sectionOrder(page).length >= 100
  )
    return page;
  const block: SectionData = {
    enabled: false,
    fields: Object.fromEntries(
      Object.keys(definition.sections[key].fields).map((field) => [field, ""]),
    ),
    styles: {},
  };
  return {
    ...page,
    removed: page.removed.filter((removed) => removed !== key),
    sections: { ...page.sections, [key]: block },
    order: [...sectionOrder(page), key],
  };
}
export const visible = (section?: SectionData) =>
  section?.enabled &&
  Object.values(section.fields).some((value) => value.trim());
export function siteLink(base: string, value: string) {
  if (!value.startsWith("/")) return value;
  return base ? base + (value === "/" ? "" : value) : value;
}
export function hostname(value: string) {
  return value.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
}
export function customHostname(value: string) {
  if (
    value.length > 253 ||
    !/^(?=.+\.)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(
      value,
    )
  )
    return false;
  const parent = hostname(process.env.NEXT_PUBLIC_APP_DOMAIN || "localhost");
  return (
    value !== parent &&
    !value.endsWith(`.${parent}`) &&
    !value.endsWith(".localhost") &&
    !value.endsWith(".local") &&
    !value.endsWith(".internal")
  );
}
