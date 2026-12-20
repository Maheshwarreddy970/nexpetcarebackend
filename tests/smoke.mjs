// Run against an isolated local server: BASE_URL=http://localhost:3100 node tests/smoke.mjs
import http from "node:http";
import https from "node:https";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const base = new URL(process.env.BASE_URL || "http://localhost:3000");
const endpoint = base.protocol === "https:" ? https : http;
const id = `smoke-${randomBytes(5).toString("hex")}`;
const industry = "auto-detailing";
const dash = `/dashboard/${industry}/${id}`;
const request = (path, { body, cookie, host, origin } = {}) =>
  new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = endpoint.request(
      new URL(path, base),
      {
        method: data ? "POST" : "GET",
        headers: {
          ...(host ? { Host: host } : {}),
          ...(cookie ? { Cookie: cookie } : {}),
          ...(data
            ? {
                "Content-Type": "application/json",
                "Content-Length": Buffer.byteLength(data),
                Origin: origin ?? base.origin,
              }
            : {}),
        },
      },
      (res) => {
        let text = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          text += chunk;
        });
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            text,
            cookie: res.headers["set-cookie"]?.[0]?.split(";")[0],
          }),
        );
        res.on("error", reject);
      },
    );
    req.on("error", reject);
    req.end(data);
  });
const post = (op, fields, cookie, origin) =>
  request("/api/manage", { body: { op, ...fields }, cookie, origin });
const expect = async (res, status) => {
  const r = await res;
  assert.equal(r.status, status, r.text.slice(0, 500));
  return r;
};
let revision = 0;
const root = (
  await expect(
    post("root-login", {
      password: process.env.ROOT_ADMIN_PASSWORD || "ownable-local",
    }),
    200,
  )
).cookie;
await expect(
  post(
    "create",
    {
      industry,
      id,
      template: "classic",
      name: "Smoke Test Studio",
      email: "private@example.com",
    },
    undefined,
  ),
  403,
);
await expect(
  post(
    "create",
    {
      industry,
      id,
      template: "classic",
      name: "Smoke Test Studio",
      email: "private@example.com",
    },
    root,
    "https://elsewhere.invalid",
  ),
  403,
);
const created = JSON.parse(
  (
    await expect(
      post(
        "create",
        {
          industry,
          id,
          template: "classic",
          name: "Smoke Test Studio",
          email: "private@example.com",
        },
        root,
      ),
      201,
    )
  ).text,
);
assert.equal(created.url, dash);
assert.ok(created.ownerCode);
const owner = (
  await expect(
    post("owner-login", { id, industry, code: created.ownerCode }),
    200,
  )
).cookie;
const update = async (op, fields, cookie = owner, status = 200) => {
  const response = await expect(
    post(op, { id, industry, revision, ...fields }, cookie),
    status,
  );
  const result = JSON.parse(response.text);
  if (result.revision !== undefined) revision = result.revision;
  return result;
};

const home = await expect(request(`/${id}`), 200);
assert.match(home.text, /Clean is only the beginning/);
assert.doesNotMatch(home.text, /private@example\.com/);
await expect(request(`/${id}/contact`), 404);
await expect(request(`/${id}/about`), 200);
await expect(request("/about", { host: `${id}.localhost:${base.port}` }), 200);
await expect(request(`/tenant-site/${id}.localhost/about`), 404);
await expect(request(`${dash}/edit/home`), 307);
assert.match(
  (await expect(request(`${dash}/edit/home`, { cookie: owner }), 200)).text,
  /Responsive preview/,
);
await expect(request(`${dash}/edit/home/json`, { cookie: owner }), 404);
await expect(request(`${dash}/edit/home/json`, { cookie: root }), 200);
await update(
  "json",
  { template: "classic", slug: "home", page: {} },
  owner,
  403,
);
await update(
  "pages",
  { template: "classic", enabled: { home: false } },
  owner,
  400,
);
await update("pages", {
  template: "classic",
  enabled: { contact: true, about: false },
});
assert.match(
  (await expect(request(`/${id}/contact`), 200)).text,
  /your vehicle/,
);
await expect(request(`/${id}/about`), 404);
const page = {
  enabled: true,
  title: "Home",
  description: "Smoke metadata",
  order: ["services", "hero"],
  sections: {
    hero: {
      enabled: true,
      fields: { heading: "SMOKE HERO ALPHA", body: "New copy" },
      styles: { heading: "text-lg" },
    },
    services: {
      enabled: true,
      fields: { heading: "SMOKE SERVICES BETA" },
      styles: {},
    },
    contact: {
      enabled: true,
      fields: { heading: "", body: "", "button-text": "", "button-link": "" },
      styles: {},
    },
  },
};
await update("page", { template: "classic", slug: "home", page });
const rendered = (await expect(request(`/${id}`), 200)).text;
assert.ok(
  rendered.indexOf("SMOKE SERVICES BETA") <
    rendered.indexOf("SMOKE HERO ALPHA"),
);
assert.match(rendered, /Smoke metadata/);
assert.doesNotMatch(rendered, /Ready for a fresh start/);
await update("page", {
  template: "classic",
  slug: "home",
  page: {
    ...page,
    removed: ["services"],
    instances: { "copy-services": "services" },
    order: ["hero", "copy-services", "contact"],
    sections: {
      ...page.sections,
      services: undefined,
      "copy-services": {
        ...page.sections.services,
        fields: { heading: "SMOKE DUPLICATED ONLY" },
      },
    },
  },
});
const copied = (await expect(request(`/${id}`), 200)).text;
assert.match(copied, /SMOKE DUPLICATED ONLY/);
assert.doesNotMatch(copied, /SMOKE SERVICES BETA/);

await expect(
  post(
    "pages",
    {
      id,
      industry,
      revision: 0,
      template: "classic",
      enabled: { about: true },
    },
    owner,
  ),
  409,
);
await update("switch", { template: "studio" });
assert.match(
  (await expect(request(`/${id}`), 200)).text,
  /A better kind of clean/,
);
await update("switch", { template: "classic" });
assert.match((await expect(request(`/${id}`), 200)).text, /SMOKE HERO ALPHA/);
await update("settings", {
  settings: {
    name: "Renamed Shop",
    email: "public@example.com",
    address: "123 Main",
    phone: "+1 111 222 3333",
    logo: "",
    accent: "#123456",
  },
});
assert.match(
  (await expect(request(`/${id}`), 200)).text,
  /public@example\.com/,
);
await update("domain", { host: "https://bad.invalid" }, owner, 400);
await update("domain", { host: "example.com" });
await update("verify-domain", {}, owner, 400);
await update("remove-domain", {});
const key = await update("new-code", {}, root);
assert.ok(key.ownerCode);
await update(
  "pages",
  { template: "classic", enabled: { contact: false } },
  owner,
  403,
);
await expect(post("owner-login", { id, industry, code: key.ownerCode }), 200);
console.log(
  "Passed: authorization, site provisioning, SSR, wildcard routing, navigation, schema editing, section reordering, caching, template switching, domain flow, and owner-code rotation.",
);
