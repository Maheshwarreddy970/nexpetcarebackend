import "server-only";
import { ZodError } from "zod";
import { AppError } from "@/lib/store";

export function assertOrigin(req: Request) {
  const origin = req.headers.get("origin");
  let source: URL | null = null;
  try {
    if (origin) source = new URL(origin);
  } catch {
    /* treated as an invalid origin */
  }
  if (
    !source ||
    !["http:", "https:"].includes(source.protocol) ||
    source.host.toLowerCase() !== req.headers.get("host")?.toLowerCase()
  ) {
    throw new AppError("This request must come from the dashboard.", 403);
  }
}
export function fail(error: unknown) {
  if (error instanceof AppError)
    return Response.json({ error: error.message }, { status: error.status });
  if (error instanceof ZodError) {
    const issue = error.issues[0];
    return Response.json(
      {
        error:
          (issue?.path?.length ? `${issue.path.join(".")}: ` : "") +
          (issue?.message ?? "Invalid input."),
      },
      { status: 400 },
    );
  }
  if (error instanceof SyntaxError)
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  console.error(
    "nexpetcare server error",
    error instanceof Error ? error.name : "unknown",
  );
  return Response.json(
    {
      error:
        "The operation could not be completed. Check the server setup and try again.",
    },
    { status: 500 },
  );
}
const rateState = globalThis as typeof globalThis & {
  __nexpetcareLogin?: Map<string, { attempts: number; until: number }>;
};
export function limitLogin(req: Request, id: string) {
  if (process.env.NODE_ENV === "development") return;
  rateState.__nexpetcareLogin ??= new Map();
  const state = rateState.__nexpetcareLogin;
  const now = Date.now();
  if (state.size > 3000)
    for (const [key, value] of state) if (value.until < now) state.delete(key);
  const ip =
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0] ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const key = `${id}:${ip}`;
  const entry = state.get(key);
  if (entry && entry.until > now) {
    if (entry.attempts >= 8)
      throw new AppError("Too many attempts. Try again in 15 minutes.", 429);
    entry.attempts++;
  } else if (state.size < 5000 || state.has(key)) {
    state.set(key, { attempts: 1, until: now + 15 * 60_000 });
  } else
    throw new AppError("Sign-in is temporarily busy. Try again later.", 429);
}
