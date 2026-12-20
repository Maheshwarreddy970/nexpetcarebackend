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
await expect(request(`/${id}/contact`), 200);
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

const sibling = `${id}-other`;
const second = await expect(
  post(
    "create",
    {
      industry,
      id: sibling,
      template: "classic",
      name: "Other tenant",
      email: "other@example.com",
    },
    root,
  ),
  201,
);
const otherOwner = (
  await expect(
    post("owner-login", {
      id: sibling,
      code: JSON.parse(second.text).ownerCode,
    }),
    200,
  )
).cookie;
await update("new-code", {}, owner, 403);
await update(
  "pages",
  { template: "classic", enabled: { about: true } },
  otherOwner,
  403,
);
await expect(
  post("settings", { industry, id: sibling, revision: 0 }, owner),
  403,
);
await expect(request(`${dash}/edit/home`, { cookie: otherOwner }), 307);
const adminInClient = await expect(request(dash, { cookie: root }), 200);
assert.doesNotMatch(
  adminInClient.text,
  /Root admin|All clients|Replace access code|View website/,
);
await expect(
  request("/api/inquiries", {
    body: {
      id,
      name: "Inquiry user",
      email: "visitor@example.com",
      website: "",
      message: "Private message for this tenant",
    },
  }),
  201,
);
assert.match(
  (await expect(request(dash, { cookie: owner }), 200)).text,
  /Private message for this tenant/,
);
for (const path of [dash, `/${id}`, `/dashboard/${industry}/${sibling}`]) {
  const response = await expect(request(path, { cookie: otherOwner }), 200);
  assert.doesNotMatch(response.text, /Private message for this tenant/);
}
await expect(
  request("/api/inquiries", {
    host: `${sibling}.localhost:${base.port}`,
    origin: `http://${sibling}.localhost:${base.port}`,
    body: {
      id,
      name: "Visitor",
      email: "visitor@example.com",
      website: "",
      message: "Wrong domain",
    },
  }),
  403,
);
await update(
  "create-page",
  { slug: "blog", title: "Reserved", kind: "page", template: "classic" },
  owner,
  409,
);
await update("create-page", {
  slug: "car-care",
  title: "Car care",
  kind: "post",
  template: "classic",
});
const article = {
  enabled: true,
  title: "Car care",
  description: "Details",
  instances: { "copy-text": "block-text" },
  sections: {
    "copy-text": {
      enabled: true,
      fields: { heading: "Private article", body: "Draft body" },
      styles: {},
    },
  },
};
await update("draft", { template: "classic", slug: "car-care", page: article });
await expect(request(`/${id}/blog`), 404);
await expect(request(`/${id}/blog/car-care`), 404);
assert.match(
  (await expect(request(`${dash}/edit/car-care`, { cookie: owner }), 200)).text,
  /Private article/,
);
await update("page", { template: "classic", slug: "car-care", page: article });
assert.match((await expect(request(`/${id}/blog`), 200)).text, /Car care/);
assert.match(
  (await expect(request(`/${id}/blog/car-care`), 200)).text,
  /Draft body/,
);
await expect(request(`/${id}/car-care`), 404);
await update("create-page", {
  slug: "fleet",
  title: "Fleet",
  kind: "page",
  template: "classic",
});
await update("page", {
  slug: "fleet",
  template: "classic",
  page: { ...article, title: "Fleet services" },
});
await update("draft", {
  slug: "fleet",
  template: "classic",
  page: { ...article, title: "Unreleased fleet page" },
});
assert.doesNotMatch(
  (await expect(request(`/${id}/fleet`), 200)).text,
  /Unreleased fleet page/,
);
await update("discard-draft", { slug: "fleet", template: "classic" });
await update("switch", { template: "studio" });
await expect(
  request("/blog/car-care", { host: `${id}.localhost:${base.port}` }),
  200,
);
await expect(request(`/${id}/fleet`), 200);
await update("delete-page", { slug: "car-care" });
await expect(request(`/${id}/blog`), 404);
await expect(request(`/${id}/blog/car-care`), 404);

assert.match(
  (await expect(request(`/${id}`), 200)).text,
  /A better kind of clean/,
);
await update("switch", { template: "blank" });
await update("page", {
  template: "blank",
  slug: "home",
  page: { ...article, title: "Blank layout" },
});
assert.match((await expect(request(`/${id}`), 200)).text, /Draft body/);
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
  "Passed: authorization, site provisioning, SSR, wildcard routing, navigation, schema editing, section reordering, caching, template switching, domain flow, owner-code rotation, tenant isolation, private drafts, inbox, custom pages and blog.",
);
