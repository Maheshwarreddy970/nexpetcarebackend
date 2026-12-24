import { platformHost } from "@/lib/platform";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const host = (req.headers.get("host") || req.nextUrl.hostname)
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  const platform = platformHost();
  const headers = new Headers(req.headers);
  headers.delete("x-nexpetcare-rewrite");
  if (pathname === "/tenant-site" || pathname.startsWith("/tenant-site/"))
    return new NextResponse("Not found", { status: 404 });
  const roots = [
    platform,
    `www.${platform}`,
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
  ];
  if (platform === "localhost" || process.env.NODE_ENV === "development")
    roots.push("localhost", "127.0.0.1", "[::1]");
  if (roots.includes(host)) return NextResponse.next({ request: { headers } });
  if (pathname === "/api/inquiries" && req.method === "POST")
    return NextResponse.next({ request: { headers } });
  if (!/^[a-z0-9.-]+$/.test(host) || !["GET", "HEAD"].includes(req.method))
    return new NextResponse("Not found", { status: 404 });
  // The header is regenerated for every request. next.config routes it internally
  // with a relative rewrite, independent of the external host vs. loopback address.
  headers.set("x-nexpetcare-rewrite", host);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|favicon.ico|icon.svg).*)"],
};
