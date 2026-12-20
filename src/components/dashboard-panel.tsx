"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { humanize, type Settings } from "@/lib/model";
import { ImageField } from "./image-field";
import { manage, messageFor } from "./client-api";

type Template = {
  slug: string;
  label: string;
  description: string;
  pageCount: number;
};
type Props = {
  id: string;
  industry: string;
  base: string;
  root: boolean;
  active: string;
  revision: number;
  settings: Settings;
  domain: { host: string; token: string; verified: boolean } | null;
  templates: Template[];
  pages: { slug: string; title: string; enabled: boolean }[];
};
export function DashboardPanel(props: Props) {
  const [enabled, setEnabled] = useState(() =>
    Object.fromEntries(props.pages.map((p) => [p.slug, p.enabled])),
  );
  const [pick, pickTemplate] = useState(props.active);
  const [settings, setSettings] = useState(props.settings);
  const [host, setHost] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(props.revision);

  useEffect(() => {
    const key = `ownable-new-code:${props.base}`;
    try {
      const next = sessionStorage.getItem(key);
      if (next) {
        sessionStorage.removeItem(key);
        setCode(next);
      }
      const notice = sessionStorage.getItem(`ownable-notice:${props.base}`);
      if (notice) {
        sessionStorage.removeItem(`ownable-notice:${props.base}`);
        setResult(notice);
      }
    } catch {
      /* private session storage may be unavailable */
    }
  }, [props.base]);

  async function update(
    op: string,
    fields: Record<string, unknown>,
    success: string,
    reload = false,
  ) {
    if (pending) return;
    setPending(op);
    setError("");
    setResult("");
    try {
      const response = await manage({
        op,
        revision,
        industry: props.industry,
        id: props.id,
        ...fields,
      });
      if (response.ownerCode) setCode(response.ownerCode);
      if (response.revision !== undefined) setRevision(response.revision);
      if (reload) {
        try {
          sessionStorage.setItem(`ownable-notice:${props.base}`, success);
        } catch {
          /* optional notice */
        }
        window.location.reload();
        return;
      }
      setResult(success);
    } catch (e) {
      setError(messageFor(e));
    } finally {
      setPending("");
    }
  }
  const field = (name: keyof Settings, value: string) =>
    setSettings((before) => ({ ...before, [name]: value }));
  const saveSettings = (e: FormEvent) => {
    e.preventDefault();
    void update("settings", { settings }, "Shared details published.");
  };
  return (
    <div className="space-y-5">
      {code && (
        <section className="panel border-[#78a85a] bg-[#eff7e5]">
          <h2 className="font-semibold">Client access code</h2>
          <p className="mt-1 text-sm text-muted">
            Share this code privately with the client. It is shown only a single
            time.
          </p>
          <code className="my-3 block break-all rounded-lg bg-white p-3">
            {code}
          </code>
          <button
            type="button"
            className="button-light"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                setResult("Access code copied.");
              } catch {
                setError(
                  "Couldn't copy automatically. Select and copy the code above.",
                );
              }
            }}
          >
            Copy code
          </button>
        </section>
      )}
      {result && <output className="notice block">{result}</output>}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="panel">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Publish navigation</p>
              <h2 className="mt-1 text-xl font-semibold">
                Pages{" "}
                <span className="ml-1 text-sm font-normal text-muted">
                  {props.pages.length}
                </span>
              </h2>
            </div>
            <button
              type="button"
              className="button"
              disabled={
                Boolean(pending) ||
                props.pages.every((p) => p.enabled === enabled[p.slug])
              }
              onClick={() =>
                void update(
                  "pages",
                  { template: props.active, enabled },
                  "Page visibility updated.",
                  true,
                )
              }
            >
              {pending === "pages" ? "Updating…" : "Update pages"}
            </button>
          </div>
          <ul className="divide-y divide-line">
            {props.pages.map((page) => (
              <li
                key={page.slug}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div>
                  <Link
                    className="font-semibold hover:underline"
                    href={`${props.base}/edit/${page.slug}`}
                  >
                    {page.title} ↗
                  </Link>
                  <p className="mt-1 text-xs text-muted">
                    /{page.slug === "home" ? "" : page.slug} ·{" "}
                    {page.enabled ? "Live" : "Hidden"}
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="size-4 accent-[#41622f]"
                    checked={enabled[page.slug]}
                    onChange={(e) =>
                      setEnabled((v) => ({
                        ...v,
                        [page.slug]: e.target.checked,
                      }))
                    }
                    disabled={page.slug === "home" || Boolean(pending)}
                    aria-label={`Publish ${page.title}`}
                  />
                  {page.slug === "home"
                    ? "Required"
                    : enabled[page.slug]
                      ? "On"
                      : "Off"}
                </label>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <p className="eyebrow">{humanize(props.industry)}</p>
          <h2 className="mt-1 text-xl font-semibold">Templates</h2>
          <p className="mb-4 mt-2 text-sm text-muted">
            Switch layouts without losing edits on your previous template.
          </p>
          <fieldset className="space-y-2">
            <legend className="sr-only">Template options</legend>
            {props.templates.map((t) => (
              <label
                key={t.slug}
                className="block cursor-pointer rounded-xl border border-line bg-paper p-3"
              >
                <div className="flex items-center gap-2">
                  <input
                    disabled={Boolean(pending)}
                    type="radio"
                    name="layout"
                    value={t.slug}
                    checked={pick === t.slug}
                    onChange={() => pickTemplate(t.slug)}
                  />
                  <span className="font-semibold">{t.label}</span>
                  {props.active === t.slug && (
                    <span className="rounded-full bg-lime px-2 py-0.5 text-[.64rem] font-bold">
                      ACTIVE
                    </span>
                  )}
                </div>
                <p className="my-1 text-xs leading-5 text-muted">
                  {t.description} · {t.pageCount}{" "}
                  {t.pageCount === 1 ? "page" : "pages"}
                </p>
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            className="button-light mt-4"
            disabled={Boolean(pending) || pick === props.active}
            onClick={() =>
              void update(
                "switch",
                { template: pick },
                "Template switched.",
                true,
              )
            }
          >
            {pending === "switch" ? "Switching…" : "Switch template"}
          </button>
        </section>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <form method="post" className="panel space-y-4" onSubmit={saveSettings}>
          <div>
            <p className="eyebrow">All pages</p>
            <h2 className="mt-1 text-xl font-semibold">Business details</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Name
              <input
                className="control mt-1"
                required
                maxLength={100}
                value={settings.name}
                onChange={(e) => field("name", e.target.value)}
              />
            </label>
            <label className="text-sm font-medium">
              Public email
              <input
                className="control mt-1"
                type="email"
                maxLength={254}
                value={settings.email}
                onChange={(e) => field("email", e.target.value)}
              />
            </label>
            <label className="text-sm font-medium">
              Phone
              <input
                className="control mt-1"
                type="tel"
                maxLength={40}
                value={settings.phone}
                onChange={(e) => field("phone", e.target.value)}
              />
            </label>
            <label className="text-sm font-medium">
              Accent color
              <input
                className="control mt-1 h-10 p-1"
                type="color"
                value={settings.accent}
                onChange={(e) => field("accent", e.target.value)}
              />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Address
            <textarea
              className="control mt-1"
              rows={2}
              maxLength={400}
              value={settings.address}
              onChange={(e) => field("address", e.target.value)}
            />
          </label>
          <ImageField
            label="Business logo"
            value={settings.logo}
            industry={props.industry}
            id={props.id}
            change={(v) => field("logo", v)}
            disabled={Boolean(pending)}
          />
          <button type="submit" className="button" disabled={Boolean(pending)}>
            {pending === "settings" ? "Updating…" : "Update business details"}
          </button>
        </form>
        <div className="space-y-5">
          <section className="panel">
            <p className="eyebrow">Website address</p>
            <h2 className="mt-1 text-xl font-semibold">Custom domain</h2>
            {props.domain ? (
              <div className="mt-3 space-y-3 text-sm">
                <p>
                  <strong>{props.domain.host}</strong> ·{" "}
                  {props.domain.verified
                    ? "DNS verified"
                    : "Waiting for verification"}
                </p>
                {!props.domain.verified && (
                  <>
                    <p className="text-muted">
                      Add this TXT record at your DNS provider:
                    </p>
                    <dl className="notice break-all">
                      <dt className="font-semibold">Name</dt>
                      <dd className="mb-2">
                        <code>{`_ownableweb.${props.domain.host}`}</code>
                      </dd>
                      <dt className="font-semibold">Value</dt>
                      <dd>
                        <code>{props.domain.token}</code>
                      </dd>
                    </dl>
                    <button
                      type="button"
                      className="button"
                      disabled={Boolean(pending)}
                      onClick={() =>
                        void update(
                          "verify-domain",
                          {},
                          "Domain ownership verified.",
                          true,
                        )
                      }
                    >
                      {pending === "verify-domain"
                        ? "Checking DNS…"
                        : "Verify TXT record"}
                    </button>
                  </>
                )}
                <p className="text-muted">
                  Also add this domain to the hosting project and follow its DNS
                  and HTTPS instructions.
                </p>
                <button
                  type="button"
                  className="button-light"
                  disabled={Boolean(pending)}
                  onClick={() => {
                    if (window.confirm("Disconnect this domain from the site?"))
                      void update(
                        "remove-domain",
                        {},
                        "Domain disconnected.",
                        true,
                      );
                  }}
                >
                  Disconnect domain
                </button>
              </div>
            ) : (
              <form
                method="post"
                className="mt-3 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  void update(
                    "domain",
                    { host },
                    "Verification record created.",
                    true,
                  );
                }}
              >
                <label className="block text-sm font-medium">
                  Domain name
                  <input
                    className="control mt-1"
                    required
                    value={host}
                    maxLength={253}
                    onChange={(e) => setHost(e.target.value)}
                    placeholder="www.example.com"
                  />
                </label>
                <button
                  type="submit"
                  className="button-light"
                  disabled={Boolean(pending)}
                >
                  Add domain
                </button>
              </form>
            )}
          </section>
          {props.root && (
            <section className="panel">
              <h2 className="font-semibold">Client access</h2>
              <p className="my-2 text-sm text-muted">
                A new code signs the client out and replaces their current code.
              </p>
              <button
                type="button"
                className="button-light"
                disabled={Boolean(pending)}
                onClick={() => {
                  if (
                    window.confirm("Replace the existing client access code?")
                  )
                    void update("new-code", {}, "New access code generated.");
                }}
              >
                Rotate access code
              </button>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
