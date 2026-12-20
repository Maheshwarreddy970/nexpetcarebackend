import { v2 as cloudinary } from "cloudinary";
import { z } from "zod";
import { canEdit } from "@/lib/auth";
import { assertOrigin, fail } from "@/lib/http";
import { slugValue } from "@/lib/model";
import { AppError, readSite } from "@/lib/store";

const max = 4 * 1024 * 1024;
export async function POST(req: Request) {
  try {
    assertOrigin(req);
    const length = Number(req.headers.get("content-length"));
    if (!length || length > max + 65536)
      throw new AppError("Choose an image under 4 MB.", 413);
    const query = new URL(req.url).searchParams;
    const { id, industry } = z
      .object({ id: slugValue, industry: slugValue })
      .parse(Object.fromEntries(query));
    const site = await readSite(id);
    if (!site || site.industry !== industry || !(await canEdit(site)))
      throw new AppError("Sign in to upload images.", 403);
    const env = process.env;
    if (
      !env.CLOUDINARY_CLOUD_NAME ||
      !env.CLOUDINARY_API_KEY ||
      !env.CLOUDINARY_API_SECRET
    )
      throw new AppError(
        "Cloudinary isn't configured. Paste an HTTPS image URL instead.",
        503,
      );
    const form = await req.formData();
    const file = form.get("image");
    if (
      !(file instanceof File) ||
      file.size === 0 ||
      file.size > max ||
      ![
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif",
        "image/gif",
      ].includes(file.type)
    ) {
      throw new AppError("Choose a JPEG, PNG, WebP, AVIF or GIF under 4 MB.");
    }
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    const buffer = Buffer.from(await file.arrayBuffer());
    const url = await new Promise<string>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "image",
            folder: `ownableweb/${id}`,
            allowed_formats: ["jpg", "jpeg", "png", "webp", "avif", "gif"],
            overwrite: false,
          },
          (err, result) => {
            if (err || !result?.secure_url)
              reject(new AppError("Cloudinary rejected this upload.", 502));
            else resolve(result.secure_url);
          },
        )
        .end(buffer);
    });
    return Response.json({ url }, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
