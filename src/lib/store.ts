import "server-only";
import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { Site, Inquiry } from "@/lib/model";

type Local = {
  inquiries?: Record<string, Inquiry[]>;
  sites: Record<string, Site>;
  domains: Record<string, string>;
};
export class AppError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}
const firebase = () =>
  Boolean(
    process.env.FIREBASE_PROJECT_ID ||
      process.env.FIRESTORE_EMULATOR_HOST ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS,
  );
const local = () =>
  (process.env.NODE_ENV === "development" && !firebase()) ||
  (process.env.OWNABLE_LOCAL_DEMO === "1" &&
    process.env.VERCEL !== "1" &&
    (!firebase() || process.env.NODE_ENV === "development"));
const localPath = () =>
  process.env.OWNABLE_LOCAL_FILE ||
  path.join(process.cwd(), ".ownable", "data.json");
// Separate the public cache when the same build is run against different stores.
export function storeScope() {
  return local()
    ? `local:${localPath()}`
    : `firestore:${process.env.FIREBASE_PROJECT_ID ?? "default"}:${process.env.FIRESTORE_EMULATOR_HOST ?? ""}`;
}
function db() {
  if (!firebase())
    throw new AppError(
      "Configure Firebase before using production storage.",
      503,
    );
  const app =
    getApps()[0] ??
    initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID,
      ...(process.env.FIRESTORE_EMULATOR_HOST
        ? {}
        : {
            credential:
              process.env.FIREBASE_CLIENT_EMAIL &&
              process.env.FIREBASE_PRIVATE_KEY
                ? cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(
                      /\\n/g,
                      "\n",
                    ),
                  })
                : applicationDefault(),
          }),
    });
  return getFirestore(app);
}
async function localRead(): Promise<Local> {
  try {
    return JSON.parse(
      await readFile(/* turbopackIgnore: true */ localPath(), "utf8"),
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { sites: {}, domains: {} };
  }
}
const globalState = globalThis as typeof globalThis & {
  __ownableLocalQueue?: Promise<unknown>;
};
function localWrite<T>(update: (data: Local) => T): Promise<T> {
  const job = (globalState.__ownableLocalQueue ?? Promise.resolve()).then(
    async () => {
      const data = await localRead();
      const output = update(data);
      const file = localPath();
      const temp = `${file}.${randomUUID()}`;
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(temp, JSON.stringify(data, null, 2), { mode: 0o600 });
      await rename(temp, file);
      return output;
    },
  );
  globalState.__ownableLocalQueue = job.catch(() => {});
  return job;
}

export async function readSite(id: string): Promise<Site | null> {
  if (local()) {
    const data = await localRead();
    return Object.hasOwn(data.sites, id) ? data.sites[id] : null;
  }
  const doc = await db().collection("sites").doc(id).get();
  return doc.exists ? (doc.data() as Site) : null;
}
type SiteSummary = Pick<Site, "id" | "industry" | "revision"> & {
  settings: Pick<Site["settings"], "name">;
};
export async function listSites(after?: string): Promise<SiteSummary[]> {
  if (local())
    return Object.values((await localRead()).sites)
      .filter((s) => !after || s.id > after)
      .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
      .slice(0, 26);
  const query = db()
    .collection("sites")
    .select("id", "industry", "settings.name", "revision")
    .orderBy("id")
    .limit(26);
  const snapshot = await (after ? query.startAfter(after) : query).get();
  return snapshot.docs.map((doc) => doc.data() as SiteSummary);
}
function fit(site: Site) {
  if (Buffer.byteLength(JSON.stringify(site)) > 850_000) {
    throw new AppError(
      "This website has reached its content limit. Shorten or remove unused content before publishing.",
      413,
    );
  }
  return site;
}
export async function createSite(site: Site) {
  fit(site);
  if (local())
    return localWrite((data) => {
      if (Object.hasOwn(data.sites, site.id))
        throw new AppError("That website slug is taken.", 409);
      data.sites[site.id] = site;
    });
  try {
    await db().collection("sites").doc(site.id).create(site);
  } catch (error) {
    if ((error as { code?: number }).code === 6)
      throw new AppError("That website slug is taken.", 409);
    throw error;
  }
}
export async function changeSite(
  id: string,
  update: (site: Site) => Site,
): Promise<{ old: Site; site: Site }> {
  const changed = (old: Site) =>
    fit({
      ...update(old),
      revision: old.revision + 1,
      updatedAt: new Date().toISOString(),
    });
  const active = (site: Site) =>
    site.domain?.verified ? site.domain.host : null;
  if (local())
    return localWrite((data) => {
      if (!Object.hasOwn(data.sites, id))
        throw new AppError("Site not found.", 404);
      const old = data.sites[id];
      const site = changed(old);
      const from = active(old),
        to = active(site);
      if (to && data.domains[to] && data.domains[to] !== id)
        throw new AppError("That domain is already connected.", 409);
      if (from && from !== to) delete data.domains[from];
      if (to) data.domains[to] = id;
      data.sites[id] = site;
      return { old, site };
    });
  const firestore = db();
  const ref = firestore.collection("sites").doc(id);
  return firestore.runTransaction(async (tx) => {
    const snapshot = await tx.get(ref);
    if (!snapshot.exists) throw new AppError("Site not found.", 404);
    const old = snapshot.data() as Site;
    const site = changed(old);
    const from = active(old),
      to = active(site);
    const refFor = (host: string) => firestore.collection("domains").doc(host);
    if (to && from !== to) {
      const claim = await tx.get(refFor(to));
      if (claim.exists && claim.data()?.site !== id)
        throw new AppError("That domain is already connected.", 409);
    }
    if (from && from !== to) tx.delete(refFor(from));
    if (to && from !== to) tx.set(refFor(to), { site: id });
    tx.set(ref, site);
    return { old, site };
  });
}
export async function readDomain(host: string): Promise<string | null> {
  if (local()) return (await localRead()).domains[host] ?? null;
  const snapshot = await db().collection("domains").doc(host).get();
  return snapshot.data()?.site ?? null;
}

export async function addInquiry(id: string, inquiry: Inquiry) {
  if (local())
    return localWrite((data) => {
      data.inquiries ??= {};
      const items = data.inquiries[id] ?? [];
      items.unshift(inquiry);
      data.inquiries[id] = items;
    });
  await db().collection("sites").doc(id).collection("inquiries").add(inquiry);
}
export async function listInquiries(id: string): Promise<Inquiry[]> {
  if (local()) return (await localRead()).inquiries?.[id]?.slice(0, 50) ?? [];
  const result = await db()
    .collection("sites")
    .doc(id)
    .collection("inquiries")
    .orderBy("createdAt", "desc")
    .limit(50)
    .get();
  return result.docs.map((doc) => doc.data() as Inquiry);
}
