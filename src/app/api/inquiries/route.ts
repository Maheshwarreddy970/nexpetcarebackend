import { platformHost } from "@/lib/platform";
import { z } from "zod";
import { assertOrigin, fail, limitLogin } from "@/lib/http";
import { slugValue, hostname, sectionKind, visible } from "@/lib/model";
import { AppError, addInquiry, readSite } from "@/lib/store";
import { pageInfo, templateFor } from "@/lib/catalog";

export async function POST(req: Request) {
  try {
    assertOrigin(req);
    const size = Number(req.headers.get("content-length"));
    if (!size || size > 16000)
      throw new AppError("Please shorten your message.", 413);
    const { id, name, email, message } = z
      .object({
        id: slugValue,
        name: z.string().trim().min(1).max(100),
        email: z.email().max(254),
        message: z.string().trim().min(1).max(3000),
        website: z.literal(""),
      })
      .parse(await req.json());
    limitLogin(req, `inquiry:${id}`);
    const site = await readSite(id);
    const host = hostname(req.headers.get("host") || "");
    const platform = platformHost();
    const allowed = [
      platform,
      `www.${platform}`,
      `${id}.${platform}`,
      process.env.VERCEL_URL,
      process.env.VERCEL_BRANCH_URL,
    ];
    if (platform === "localhost" || process.env.NODE_ENV === "development")
      allowed.push("127.0.0.1", "localhost", "[::1]");
    if (
      !allowed.includes(host) &&
      !(site?.domain?.verified && site.domain.host === host)
    )
      throw new AppError("Invalid website address.", 403);
    const template = site && templateFor(site.industry, site.template);
    const page = site && template && pageInfo(site, template, "contact")?.data;
    if (
      !page?.enabled ||
      !Object.keys(page.sections).some(
        (key) =>
          sectionKind(page, key) === "intro" && visible(page.sections[key]),
      )
    )
      throw new AppError("Contact form unavailable.", 404);
    await addInquiry(id, {
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    });
    return Response.json({ sent: true }, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
