import "server-only";
import {
  createHmac,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import type { Site } from "@/lib/model";
import { AppError } from "@/lib/store";

const demo = () => process.env.NODE_ENV === "development";
const expiry = 60 * 60 * 12;
type Session =
  | { role: "root"; stamp: string; until: number }
  | { role: "owner"; site: string; stamp: string; until: number };
const rootCookie = "nexpetcare_root";
const ownerCookie = (id: string) => `nexpetcare_owner_${id}`;
function signingKey() {
  const secret = process.env.AUTH_COOKIE_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (
    demo() &&
    !secret &&
    !process.env.ROOT_ADMIN_PASSWORD &&
    !process.env.FIREBASE_PROJECT_ID &&
    !process.env.GOOGLE_APPLICATION_CREDENTIALS &&
    !process.env.FIRESTORE_EMULATOR_HOST
  )
    return "local-only-nexpetcare-demo-session-key-v1";
  throw new AppError(
    "Configure a AUTH_COOKIE_SECRET of at least 32 characters.",
    503,
  );
}
export function rootPassword() {
  const password =
    process.env.ROOT_ADMIN_PASSWORD ||
    (demo() &&
      !process.env.FIREBASE_PROJECT_ID &&
      !process.env.GOOGLE_APPLICATION_CREDENTIALS &&
      !process.env.FIRESTORE_EMULATOR_HOST
      ? "nexpetcare-local"
      : "");
  if (!password)
    throw new AppError("Configure ROOT_ADMIN_PASSWORD first.", 503);
  if (!demo() && password.length < 16)
    throw new AppError(
      "ROOT_ADMIN_PASSWORD needs at least 16 characters.",
      503,
    );
  return password;
}
export function equal(value: string, expected: string) {
  const digest = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(value), digest(expected));
}
export const newKey = () => randomBytes(24).toString("base64url");
export const hashKey = (key: string) =>
  createHash("sha256").update(key).digest("hex");
const stamp = (hash: string) =>
  createHash("sha256").update(`nexpetcare-session:${hash}`).digest("hex");
const mac = (encoded: string) =>
  createHmac("sha256", signingKey()).update(encoded).digest("base64url");

async function read(name: string): Promise<Session | null> {
  const raw = (await cookies()).get(name)?.value;
  if (!raw || raw.length > 600) return null;
  const [payload, signature, extra] = raw.split(".");
  if (!signature || extra !== undefined || !equal(signature, mac(payload)))
    return null;
  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString(),
    ) as Session;
    return data.until > Date.now() ? data : null;
  } catch {
    return null;
  }
}
async function write(name: string, session: Session) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  (await cookies()).set(name, `${payload}.${mac(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: !demo() && process.env.NEXPETCARE_LOCAL_DEMO !== "1",
    path: "/",
    maxAge: expiry,
  });
}
export async function isRoot() {
  const session = await read(rootCookie);
  return (
    session?.role === "root" &&
    !!session.stamp &&
    equal(session.stamp, mac(`root:${rootPassword()}`))
  );
}
export async function canEdit(site: Site) {
  if (await isRoot()) return true;
  const session = await read(ownerCookie(site.id));
  return (
    session?.role === "owner" &&
    session.site === site.id &&
    equal(session.stamp, stamp(site.ownerKey))
  );
}
async function clearPreviousLogin() {
  const jar = await cookies();
  for (const { name } of jar.getAll()) {
    if (name === rootCookie || name.startsWith("nexpetcare_owner_"))
      jar.delete(name);
  }
}
export async function loginRoot() {
  await clearPreviousLogin();
  await write(rootCookie, {
    role: "root",
    stamp: mac(`root:${rootPassword()}`),
    until: Date.now() + expiry * 1000,
  });
}
export async function loginOwner(site: Site) {
  await clearPreviousLogin();
  await write(ownerCookie(site.id), {
    role: "owner",
    site: site.id,
    stamp: stamp(site.ownerKey),
    until: Date.now() + expiry * 1000,
  });
}
export async function logout(site?: string) {
  (await cookies()).delete(site ? ownerCookie(site) : rootCookie);
}
