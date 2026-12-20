"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  duplicateSection,
  humanize,
  removeSection,
  reorderSection,
  restoreSection,
  sectionKind,
  sectionOrder,
  styleOptions,
  styleTargets,
  type Definition,
  type PageData,
  type SectionData,
  type Settings,
} from "@/lib/model";
import { cn } from "@/lib/utils";
import { PagePreview } from "./page-preview";
import { ImageField } from "./image-field";
import { manage, messageFor } from "./client-api";

type Props = {
  id: string;
  industry: string;
  template: string;
  slug: string;
  revision: number;
  initial: PageData;
  base: string;
  publicHref: string;
  definition: Definition;
  settings?: Settings;
  links?: { title: string; href: string }[];
};
function indexAfter(order: string[], selected: string) {
  const i = order.indexOf(selected);
  return i < order.length - 1 ? i + 1 : i - 1;
}
function usePublish(props: Props) {
  const [revision, setRevision] = useState(props.revision);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  async function publish(page: unknown, op: "page" | "json") {
    if (pending) return false;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const result = await manage({
        op,
        page,
        revision,
        id: props.id,
        industry: props.industry,
        template: props.template,
        slug: props.slug,
      });
      if (result.revision !== undefined) setRevision(result.revision);
      setNotice("Changes published.");
      return true;
    } catch (e) {
      setError(messageFor(e));
      return false;
    } finally {
      setPending(false);
    }
  }
  return { pending, notice, error, publish };
}

export function PageEditor(props: Props) {
  const [page, setPage] = useState(props.initial);
  const [published, setPublished] = useState(props.initial);
  const [selected, setSelected] = useState(
    sectionOrder(props.initial)[0] || "",
  );
  const [dragged, setDragged] = useState<string | null>(null);
  const [styled, setStyled] =
    useState<(typeof styleTargets)[number]>("heading");
  const { pending, notice, error, publish } = usePublish(props);
  const dirty = JSON.stringify(page) !== JSON.stringify(published);
  useEffect(() => {
    if (!dirty) return;
    const protect = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    addEventListener("beforeunload", protect);
    return () => removeEventListener("beforeunload", protect);
  }, [dirty]);
  const order = sectionOrder(page);
  const section = page.sections[selected];
  const spec = props.definition.sections[sectionKind(page, selected)];
  const labelFor = (key: string) => {
    const kind = sectionKind(page, key);
    const label = props.definition.sections[kind]?.label || humanize(kind);
    if (kind === key) return label;
    const index = sectionOrder(page)
      .filter((id) => id !== kind && sectionKind(page, id) === kind)
      .indexOf(key);
    return `${label} copy${index > 0 ? ` ${index + 1}` : ""}`;
  };
  const updateSection = (patch: (s: SectionData) => SectionData) =>
    setPage((p) => ({
      ...p,
      sections: { ...p.sections, [selected]: patch(p.sections[selected]) },
    }));
  const field = (name: string, value: string) =>
    updateSection((s) => ({ ...s, fields: { ...s.fields, [name]: value } }));
  function move(key: string, by: number) {
    const i = order.indexOf(key),
      next = [...order],
      to = i + by;
    if (i < 0 || to < 0 || to >= next.length) return;
    setPage((p) => reorderSection(p, key, next[to]));
  }
  return (
    <form
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await publish(page, "page")) setPublished(page);
      }}
      className="space-y-5"
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-3 shadow-sm">
        <div className="pl-2 text-sm font-medium">
          {dirty ? "Unpublished changes" : "No unsaved changes"}
        </div>
        <div className="flex flex-wrap gap-2">
          {props.settings && props.links && (
            <PagePreview
              industry={props.industry}
              template={props.template}
              slug={props.slug}
              base={`/${props.id}`}
              page={page}
              settings={props.settings}
              links={props.links}
            />
          )}
          <a
            className="button-light"
            href={props.publicHref}
            target="_blank"
            rel="noreferrer"
          >
            View live ↗
          </a>
          <button type="submit" className="button" disabled={pending || !dirty}>
            {pending ? "Updating…" : "Update"}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="notice text-red-800">
          {error}
        </p>
      )}
      {notice && !dirty && <output className="notice block">{notice}</output>}
      <div className="grid items-start gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="panel">
          <h2 className="font-semibold">Sections</h2>
          <p className="mb-3 mt-1 text-xs leading-5 text-muted">
            Drag the handle or use the arrows to reorder. Changes go live only
            after Update.
          </p>
          {order.length ? (
            <ul className="space-y-1">
              {order.map((key, index) => (
                <li
                  key={key}
                  className={
                    "flex items-center gap-1 rounded-lg p-1 " +
                    (selected === key ? "bg-paper" : "") +
                    (dragged === key ? " opacity-60" : "")
                  }
                  onDragOver={(e) => {
                    if (dragged) {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = "move";
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const from = e.dataTransfer.getData("text/plain");
                    if (dragged && dragged === from)
                      setPage((p) => reorderSection(p, from, key));
                    setDragged(null);
                  }}
                >
                  <span
                    draggable={!pending}
                    onDragStart={(e) => {
                      setDragged(key);
                      e.dataTransfer.effectAllowed = "move";
                      e.dataTransfer.setData("text/plain", key);
                    }}
                    onDragEnd={() => setDragged(null)}
                    className="cursor-grab select-none px-1 text-muted"
                    title="Drag to reorder"
                    aria-hidden
                  >
                    ⋮⋮
                  </span>
                  <button
                    type="button"
                    className="flex flex-1 items-center justify-between gap-1 rounded-md px-1 py-2 text-left text-sm font-medium"
                    onClick={() => setSelected(key)}
                    aria-pressed={selected === key}
                  >
                    {labelFor(key)}
                    <span className="text-xs text-muted">
                      {page.sections[key].enabled ? "On" : "Off"}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="p-1 text-sm disabled:opacity-25"
                    aria-label={`Move ${labelFor(key)} up`}
                    disabled={index === 0 || pending}
                    onClick={() => move(key, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="p-1 text-sm disabled:opacity-25"
                    aria-label={`Move ${labelFor(key)} down`}
                    disabled={index === order.length - 1 || pending}
                    onClick={() => move(key, 1)}
                  >
                    ↓
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No sections on this page.</p>
          )}
          {!!page.removed?.length && (
            <div className="mt-4 border-t border-line pt-3">
              <p className="eyebrow">Add back a section</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {page.removed.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="button-light px-3 py-1.5 text-xs"
                    disabled={pending}
                    onClick={() => {
                      setPage((p) => restoreSection(p, key, props.definition));
                      setSelected(key);
                    }}
                  >
                    + {props.definition.sections[key]?.label || humanize(key)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="space-y-5">
          <fieldset className="panel space-y-4" disabled={pending}>
            <h2 className="font-semibold">Page details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Page title
                <input
                  className="control mt-2"
                  required
                  maxLength={80}
                  value={page.title}
                  onChange={(e) =>
                    setPage((p) => ({ ...p, title: e.target.value }))
                  }
                />
              </label>
              <label className="text-sm font-medium">
                Search description
                <input
                  className="control mt-2"
                  maxLength={300}
                  value={page.description}
                  onChange={(e) =>
                    setPage((p) => ({ ...p, description: e.target.value }))
                  }
                />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                className="size-4 accent-[#41622f]"
                type="checkbox"
                checked={page.enabled}
                disabled={props.slug === "home"}
                onChange={(e) =>
                  setPage((p) => ({ ...p, enabled: e.target.checked }))
                }
              />{" "}
              {props.slug === "home"
                ? "Home is always published"
                : "Show this page on the live site"}
            </label>
          </fieldset>
          {section && spec && (
            <fieldset className="panel space-y-5" disabled={pending}>
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <p className="eyebrow">Section content</p>
                  <h2 className="mt-1 text-xl font-semibold">
                    {labelFor(selected)}
                  </h2>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    className="size-4 accent-[#41622f]"
                    type="checkbox"
                    checked={section.enabled}
                    onChange={(e) => {
                      const enabled = e.target.checked;
                      updateSection((s) => ({ ...s, enabled }));
                    }}
                  />{" "}
                  Show section
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="button-light py-1.5"
                  disabled={pending || order.length >= 100}
                  onClick={() => {
                    const key = `copy-${crypto.randomUUID()}`;
                    setPage((p) => duplicateSection(p, selected, key));
                    setSelected(key);
                  }}
                >
                  Duplicate section
                </button>
                <button
                  type="button"
                  className="button-light py-1.5 text-red-800"
                  disabled={pending}
                  onClick={() => {
                    const next = order[indexAfter(order, selected)] || "";
                    setPage((p) => removeSection(p, selected));
                    setSelected(next);
                  }}
                >
                  Delete section
                </button>
              </div>
              {section.enabled &&
                !Object.values(section.fields).some((v) => v.trim()) && (
                  <p className="notice">
                    Empty sections stay hidden, even when switched on.
                  </p>
                )}
              {Object.entries(spec.fields).map(([key, type]) => {
                const label = humanize(key),
                  value = section.fields[key] || "";
                if (type === "image")
                  return (
                    <ImageField
                      key={`${selected}:${key}`}
                      label={label}
                      value={value}
                      industry={props.industry}
                      id={props.id}
                      change={(url) => field(key, url)}
                      disabled={pending}
                    />
                  );
                if (type === "textarea")
                  return (
                    <label key={key} className="block text-sm font-medium">
                      {label}
                      <textarea
                        className="control mt-2"
                        rows={4}
                        maxLength={5000}
                        value={value}
                        onChange={(e) => field(key, e.target.value)}
                      />
                    </label>
                  );
                return (
                  <label key={key} className="block text-sm font-medium">
                    {label}
                    <input
                      className="control mt-2"
                      placeholder={
                        type === "url"
                          ? "/services or https://…"
                          : type === "color"
                            ? "#aabbcc, or blank for default"
                            : undefined
                      }
                      pattern={type === "color" ? "#[0-9a-fA-F]{6}" : undefined}
                      maxLength={type === "url" ? 2048 : 5000}
                      value={value}
                      onChange={(e) => field(key, e.target.value)}
                    />
                  </label>
                );
              })}
              <div className="space-y-3 border-t border-line pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold">Appearance</h3>
                  <label className="flex items-center gap-2 text-xs font-semibold">
                    Apply to
                    <select
                      className="control w-auto"
                      value={styled}
                      onChange={(e) =>
                        setStyled(e.target.value as typeof styled)
                      }
                    >
                      {styleTargets.map((t) => (
                        <option key={t} value={t}>
                          {humanize(t)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                {styled === "heading" && (
                  <div className="overflow-hidden rounded-xl bg-paper p-4">
                    <p
                      className={cn(
                        "break-words text-xl font-semibold",
                        section.styles.heading,
                      )}
                    >
                      {section.fields.heading || "Heading preview"}
                    </p>
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(styleOptions).map(([label, choices]) => {
                    const classes = (section.styles[styled] || "")
                      .split(/\s+/)
                      .filter(Boolean);
                    const values: readonly string[] = choices;
                    return (
                      <label className="text-xs font-medium" key={label}>
                        {label}
                        <select
                          className="control mt-1"
                          value={classes.find((c) => values.includes(c)) || ""}
                          onChange={(e) => {
                            const next = [
                              ...classes.filter((c) => !values.includes(c)),
                              e.target.value,
                            ]
                              .filter(Boolean)
                              .join(" ");
                            updateSection((s) => ({
                              ...s,
                              styles: { ...s.styles, [styled]: next },
                            }));
                          }}
                        >
                          <option value="">Template default</option>
                          {choices.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    );
                  })}
                </div>
              </div>
            </fieldset>
          )}
        </div>
      </div>
    </form>
  );
}

export function JsonEditor(props: Props) {
  const initial = JSON.stringify(props.initial, null, 2);
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [bad, setBad] = useState("");
  const { pending, notice, error, publish } = usePublish(props);
  const dirty = text !== saved;
  return (
    <form
      method="post"
      className="panel space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBad("");
        let data: unknown;
        try {
          data = JSON.parse(text);
        } catch {
          setBad("Invalid JSON. Fix the syntax before updating.");
          return;
        }
        if (await publish(data, "json")) {
          const pretty = JSON.stringify(data, null, 2);
          setSaved(pretty);
          setText(pretty);
        }
      }}
    >
      <p className="text-sm text-muted">
        Copy or replace this page’s JSON. Only supported fields and style
        classes are published.
      </p>
      {bad || error ? (
        <p role="alert" className="notice text-red-800">
          {bad || error}
        </p>
      ) : null}
      {notice && !dirty && <output className="notice block">{notice}</output>}
      <label className="block text-sm font-semibold">
        Page JSON
        <textarea
          className="control mt-2 min-h-96 font-mono text-xs leading-6"
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="button" disabled={pending || !dirty}>
          {pending ? "Updating…" : "Update JSON"}
        </button>
        <button
          type="button"
          className="button-light"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setBad("");
            } catch {
              setBad("Select the JSON and copy it manually.");
            }
          }}
        >
          Copy JSON
        </button>
        <Link
          className="button-light"
          href={`${props.base}/edit/${props.slug}`}
        >
          Back to content editor
        </Link>
      </div>
    </form>
  );
}
