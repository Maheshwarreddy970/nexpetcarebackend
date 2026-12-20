"use client";

import { useState, type FormEvent } from "react";
import { humanize, slugify } from "@/lib/model";
import { manage, messageFor, useHydrated } from "./client-api";

type Choice = {
  industry: string;
  slug: string;
  label: string;
  description: string;
  count: number;
};
export function Onboarding({ choices }: { choices: Choice[] }) {
  const hydrated = useHydrated();
  const [industry, setIndustry] = useState(choices[0]?.industry || "");
  const [choice, setChoice] = useState(choices[0]?.slug || "");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{
    url: string;
    ownerCode: string;
  } | null>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!hydrated || pending || created) return;
    const email = String(new FormData(e.currentTarget).get("email") || "");
    setPending(true);
    setError("");
    try {
      const out = await manage({
        op: "create",
        industry,
        template: choice,
        email,
        name,
        id: slug ?? slugify(name),
      });
      if (out.url && out.ownerCode) {
        setCreated({ url: out.url, ownerCode: out.ownerCode });
        try {
          sessionStorage.setItem(`ownable-new-code:${out.url}`, out.ownerCode);
          window.location.assign(out.url);
        } catch {
          /* on-screen fallback */
        }
      }
    } catch (e) {
      setError(messageFor(e));
    } finally {
      setPending(false);
    }
  }
  if (created)
    return (
      <div className="panel space-y-3">
        <p>Copy this site access code before opening the dashboard.</p>
        <code className="break-all">{created.ownerCode}</code>
        <div>
          <a href={created.url} className="button">
            Open dashboard ↗
          </a>
        </div>
      </div>
    );
  return (
    <form method="post" className="panel space-y-6" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Business name
          <input
            className="control mt-2"
            value={name}
            maxLength={100}
            minLength={2}
            required
            onChange={(e) => setName(e.target.value)}
            placeholder="Northline Detail Studio"
          />
        </label>
        <label className="text-sm font-medium">
          Client email
          <input
            className="control mt-2"
            type="email"
            name="email"
            required
            maxLength={254}
            placeholder="owner@example.com"
          />
        </label>
        <label className="text-sm font-medium">
          Website slug
          <input
            className="control mt-2"
            value={slug ?? slugify(name)}
            onChange={(e) => setSlug(e.target.value)}
            required
            maxLength={63}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            placeholder="northline-detail-studio"
          />
        </label>
        <label className="text-sm font-medium">
          Industry
          <select
            className="control mt-2"
            value={industry}
            required
            onChange={(e) => {
              const next = e.target.value;
              setIndustry(next);
              setChoice(choices.find((x) => x.industry === next)?.slug || "");
            }}
          >
            {[...new Set(choices.map((x) => x.industry))].map((id) => (
              <option key={id} value={id}>
                {humanize(id)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">
          Starting template
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {choices
            .filter((x) => x.industry === industry)
            .map((t) => (
              <label
                key={t.slug}
                className={
                  "cursor-pointer rounded-xl border p-4 " +
                  (t.slug === choice
                    ? "border-[#527d38] bg-[#eff7e5]"
                    : "border-line bg-paper")
                }
              >
                <div className="flex items-center gap-2">
                  <input
                    name="template"
                    type="radio"
                    value={t.slug}
                    checked={t.slug === choice}
                    onChange={() => setChoice(t.slug)}
                  />
                  <span className="font-semibold">{t.label}</span>
                </div>
                <p className="my-2 text-sm text-muted">{t.description}</p>
                <span className="eyebrow">
                  {t.count} {t.count === 1 ? "page" : "pages"}
                </span>
              </label>
            ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="button"
        disabled={!hydrated || pending || !choice}
      >
        {pending ? "Creating website…" : "Create website ↗"}
      </button>
    </form>
  );
}
