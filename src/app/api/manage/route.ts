import { resolveTxt } from "node:dns/promises";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { AppError, changeSite, createSite, readSite } from "@/lib/store";
import {
  canEdit,
  equal,
  hashKey,
  isRoot,
  loginOwner,
  loginRoot,
  logout,
  newKey,
  rootPassword,
} from "@/lib/auth";
import { assertOrigin, fail, limitLogin } from "@/lib/http";
import { getPage, templateFor } from "@/lib/catalog";
import {
  customHostname,
  hostname,
  reserved,
  settingsSchema,
  slugValue,
  starterPage,
  validatePage,
  type PageData,
  type Site,
} from "@/lib/model";
import { invalidateSite } from "@/lib/published";

const names = z.object({ industry: slugValue, id: slugValue });
const basic = z.object({ op: z.string() });
const revisionSchema = z.int().nonnegative();
const pathFor = (industry: string, id: string) =>
  `/dashboard/${industry}/${id}`;

export async function POST(req: Request) {
  try {
    assertOrigin(req);
    if (Number(req.headers.get("content-length") || 0) > 220_000)
      throw new AppError("This update is too large.", 413);
    const content = await req.text();
    if (Buffer.byteLength(content) > 220_000)
      throw new AppError("This update is too large.", 413);
    const raw = JSON.parse(content) as unknown;
    const { op } = basic.parse(raw);
    if (op === "root-login") {
      limitLogin(req, "root");
      const { password } = z
        .object({ password: z.string().max(512) })
        .parse(raw);
      if (!equal(password, rootPassword()))
        throw new AppError("Incorrect password.", 401);
      await loginRoot();
      return Response.json({ url: "/root-admin/add-client" });
    }
    if (op === "root-logout") {
      await logout();
      return Response.json({ url: "/" });
    }
    if (op === "create") {
      if (!(await isRoot())) throw new AppError("Root access required.", 403);
      const data = names
        .extend({
          name: z.string().trim().min(2).max(100),
          email: z.email().max(254),
          template: slugValue,
        })
        .parse(raw);
      if (
        reserved.has(data.id) ||
        ["constructor", "prototype"].includes(data.id)
      )
        throw new AppError("Choose another website slug.");
      const template = templateFor(data.industry, data.template);
      if (!template)
        throw new AppError("Choose a template from this industry.");
      const ownerCode = newKey();
      const now = new Date().toISOString();
      const site: Site = {
        id: data.id,
        industry: data.industry,
        template: data.template,
        ownerEmail: data.email,
        ownerKey: hashKey(ownerCode),
        settings: settingsSchema.parse({
          name: data.name,
          email: "",
          address: "",
          phone: "",
          logo: "",
          accent: "#b8e568",
        }),
        templates: {
          [template.slug]: {
            pages: Object.fromEntries(
              Object.keys(template.pages).map((slug) => [
                slug,
                starterPage(template, slug),
              ]),
            ),
          },
        },
        domain: null,
        revision: 0,
        createdAt: now,
        updatedAt: now,
      };
      await createSite(site);
      invalidateSite(site.id);
      return Response.json(
        { url: pathFor(site.industry, site.id), ownerCode },
        { status: 201 },
      );
    }
    const { id, industry } = names.parse(raw);
    if (op === "owner-logout") {
      await logout(id);
      return Response.json({ url: pathFor(industry, id) });
    }
    const current = await readSite(id);
    if (!current || current.industry !== industry)
      throw new AppError("Site not found.", 404);
    if (op === "owner-login") {
      limitLogin(req, id);
      const { code } = z
        .object({ code: z.string().trim().max(128) })
        .parse(raw);
      if (!equal(hashKey(code), current.ownerKey))
        throw new AppError("Incorrect access code.", 401);
      await loginOwner(current);
      return Response.json({ url: pathFor(industry, id) });
    }
    if (!(await canEdit(current)))
      throw new AppError("Sign in to edit this website.", 403);
    const root = await isRoot();
    const { revision } = z.object({ revision: revisionSchema }).parse(raw);
    let replace: (site: Site) => Site;
    let ownerCode: string | undefined;
    if (op === "settings") {
      const { settings } = z.object({ settings: settingsSchema }).parse(raw);
      replace = (site) => ({ ...site, settings });
    } else if (op === "switch") {
      const { template: slug } = z.object({ template: slugValue }).parse(raw);
      const template = templateFor(industry, slug);
      if (!template)
        throw new AppError("Choose a template from this industry.");
      replace = (site) => ({
        ...site,
        template: slug,
        templates: {
          ...site.templates,
          [slug]: site.templates[slug] ?? {
            pages: Object.fromEntries(
              Object.keys(template.pages).map((page) => [
                page,
                starterPage(template, page),
              ]),
            ),
          },
        },
      });
    } else if (op === "pages") {
      const { template: active, enabled } = z
        .object({
          template: slugValue,
          enabled: z.record(slugValue, z.boolean()),
        })
        .parse(raw);
      const template = templateFor(industry, active);
      if (!template || active !== current.template)
        throw new AppError("Reload to see the active template.", 409);
      for (const [slug, value] of Object.entries(enabled)) {
        if (!getPage(template, slug))
          throw new AppError("Template page not found.", 404);
        if (slug === "home" && !value)
          throw new AppError("The home page must stay active.");
      }
      replace = (site) => {
        const pages = { ...site.templates[active]?.pages };
        for (const [slug, value] of Object.entries(enabled))
          pages[slug] = {
            ...(pages[slug] ?? starterPage(template, slug)),
            enabled: value,
          };
        return {
          ...site,
          templates: { ...site.templates, [active]: { pages } },
        };
      };
    } else if (op === "page" || op === "toggle" || op === "json") {
      const { slug, template: active } = z
        .object({ slug: slugValue, template: slugValue })
        .parse(raw);
      const template = templateFor(industry, active);
      if (!template || !getPage(template, slug))
        throw new AppError("Template page not found.", 404);
      if (active !== current.template)
        throw new AppError(
          "Your active template changed. Reload before updating.",
          409,
        );
      if (op === "json" && !root)
        throw new AppError("Root access required.", 403);
      let page: PageData | null = null;
      if (op === "page" || op === "json")
        page = validatePage(
          template,
          slug,
          z.object({ page: z.unknown() }).parse(raw).page,
        );
      else {
        const { enabled } = z.object({ enabled: z.boolean() }).parse(raw);
        if (slug === "home" && !enabled)
          throw new AppError("The home page must stay active.");
        page = {
          ...(current.templates[active]?.pages[slug] ??
            starterPage(template, slug)),
          enabled,
        };
      }
      const next = page;
      replace = (site) => ({
        ...site,
        templates: {
          ...site.templates,
          [active]: {
            pages: { ...site.templates[active]?.pages, [slug]: next },
          },
        },
      });
    } else if (op === "new-code") {
      if (!root) throw new AppError("Root access required.", 403);
      ownerCode = newKey();
      const hash = hashKey(ownerCode);
      replace = (site) => ({ ...site, ownerKey: hash });
    } else if (op === "domain") {
      const host = hostname(
        z.object({ host: z.string().max(260) }).parse(raw).host,
      );
      if (!customHostname(host))
        throw new AppError(
          "Enter a public custom hostname without http or a path.",
        );
      if (current.domain)
        throw new AppError("Remove the existing domain before adding another.");
      const token = `ownableweb=${randomBytes(18).toString("hex")}`;
      replace = (site) => ({
        ...site,
        domain: { host, token, verified: false },
      });
    } else if (op === "verify-domain") {
      if (!current.domain) throw new AppError("Add a domain first.");
      const { host, token } = current.domain;
      const entries = await resolveTxt(`_ownableweb.${host}`).catch(() => []);
      if (!entries.some((parts) => parts.join("") === token))
        throw new AppError(
          "The TXT record wasn't found yet. Check the exact name and value, then retry.",
        );
      replace = (site) => ({
        ...site,
        domain: { host, token, verified: true },
      });
    } else if (op === "remove-domain") {
      replace = (site) => ({ ...site, domain: null });
    } else throw new AppError("Unknown operation.", 400);

    const { old, site } = await changeSite(id, (site) => {
      if (!root && site.ownerKey !== current.ownerKey)
        throw new AppError("Your access code changed. Sign in again.", 403);
      if (site.revision !== revision)
        throw new AppError(
          "Another edit was published first. Reload before updating.",
          409,
        );
      return replace(site);
    });
    invalidateSite(id, old.domain?.host, site.domain?.host);
    return Response.json({ revision: site.revision, ownerCode });
  } catch (error) {
    return fail(error);
  }
}
