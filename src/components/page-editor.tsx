"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  blocks,
  insertBlock,
  sectionDefinition,
  visible,
  validatePage,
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
import { templateFor } from "@/lib/catalog";
import {
  ChevronLeft,
  ChevronDown,
  ArrowDown,
  ArrowUp,
  Undo2,
  Redo2,
  GripVertical,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  Copy,
  Settings2,
  Layers3,
  SlidersHorizontal,
  MonitorPlay,
  X,
  LayoutTemplate,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Type,
  PanelTop,
  PanelLeft,
  MousePointer2,
  CircleHelp,
  Download,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Devices, PagePreview } from "./page-preview";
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
  async function publish(
    page: unknown,
    op: "page" | "json" | "draft" | "discard-draft",
  ) {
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
      setNotice(
        op === "draft"
          ? "Draft saved"
          : op === "discard-draft"
            ? "Draft discarded"
            : "Published",
      );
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

type VisualProps = Props & {
  settings: Settings;
  links: { title: string; href: string }[];
  pages: { slug: string; title: string }[];
  live: PageData;
  hasDraft: boolean;
  custom?: boolean;
  post?: boolean;
  demo?: boolean;
};
const blockIcons: Record<string, typeof Type> = {
  "block-cover": PanelTop,
  "block-split": PanelLeft,
  "block-text": Type,
  "block-image": ImageIcon,
  "block-action": MousePointer2,
  "block-faq": CircleHelp,
};
export function PageEditor(props: VisualProps) {
  const [history, setHistory] = useState<{
    past: PageData[];
    page: PageData;
    future: PageData[];
  }>({ past: [], page: props.initial, future: [] });
  const { page, past, future } = history;
  useEffect(() => {
    if (
      !props.demo ||
      props.industry !== "travel" ||
      props.template !== "alpine" ||
      props.slug !== "home" ||
      new URLSearchParams(window.location.search).get("sample") !== "wayfare"
    )
      return;
    try {
      const raw = sessionStorage.getItem("ownable:wayfare");
      sessionStorage.removeItem("ownable:wayfare");
      const template = templateFor(props.industry, props.template);
      if (raw && template)
        setHistory({
          past: [],
          page: validatePage(template, props.slug, JSON.parse(raw)),
          future: [],
        });
    } catch {
      /* Fall back to the starter content when storage is unavailable. */
    }
  }, [props.demo, props.industry, props.template, props.slug]);
  const [saved, setSaved] = useState(props.initial);
  const [live, setLive] = useState(props.live);
  const [draft, setDraft] = useState(props.hasDraft);
  const [selected, setSelected] = useState(sectionOrder(page)[0] || "");
  const [device, setDevice] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(max-width:650px)").matches) setDevice(2);
  }, []);
  const [focus, setFocus] = useState(false);
  const [panel, setPanel] = useState("canvas");
  const [adding, setAdding] = useState(!selected);
  const [dragged, setDragged] = useState("");
  const [target, setTarget] = useState("");
  const [styled, setStyled] =
    useState<(typeof styleTargets)[number]>("heading");
  const { pending, notice, error, publish } = usePublish(props);
  const dirty = JSON.stringify(page) !== JSON.stringify(saved);
  const order = sectionOrder(page);
  const section = page.sections[selected];
  const spec = sectionDefinition(props.definition, sectionKind(page, selected));
  const canPublish =
    order.some((id) => visible(page.sections[id])) &&
    (dirty || draft || !live.enabled);
  function setPage(update: (p: PageData) => PageData) {
    setHistory((h) => {
      const next = update(h.page);
      return next === h.page
        ? h
        : { past: [...h.past.slice(-49), h.page], page: next, future: [] };
    });
  }
  function travel(back: boolean) {
    const next = back ? past.at(-1) : future[0];
    if (!next) return;
    setHistory(
      back
        ? { past: past.slice(0, -1), page: next, future: [page, ...future] }
        : { past: [...past, page], page: next, future: future.slice(1) },
    );
    if (!next.sections[selected]) setSelected(sectionOrder(next)[0] || "");
  }
  async function save(op: "draft" | "page" | "discard-draft") {
    const next =
      op === "discard-draft"
        ? live
        : op === "page"
          ? { ...page, enabled: true }
          : page;
    if (
      op === "discard-draft" &&
      !window.confirm("Discard all edits since the last publication?")
    )
      return;
    if (await publish(next, op)) {
      setSaved(next);
      setDraft(op === "draft");
      if (op === "page") setLive(next);
      if (op !== "draft") {
        setHistory({ past: [], page: next, future: [] });
        if (!next.sections[selected]) setSelected(sectionOrder(next)[0] || "");
      }
    }
  }
  useEffect(() => {
    if (!dirty || props.demo) return;
    const protect = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", protect);
    return () => window.removeEventListener("beforeunload", protect);
  }, [dirty, props.demo]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setFocus(false);
        setPanel("canvas");
        setAdding(false);
      }
      if (!(e.metaKey || e.ctrlKey) || pending) return;
      if (e.key.toLowerCase() === "s" && !props.demo) {
        e.preventDefault();
        if (dirty) void save("draft");
      }
      if (
        e.key.toLowerCase() === "z" &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        )
      ) {
        e.preventDefault();
        travel(!e.shiftKey);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  function select(key: string) {
    setSelected(key);
    setPanel("inspector");
    setAdding(false);
  }
  function labelFor(key: string) {
    const kind = sectionKind(page, key);
    const label =
      sectionDefinition(props.definition, kind)?.label || humanize(kind);
    const index = order
      .filter((id) => sectionKind(page, id) === kind)
      .indexOf(key);
    return index > 0 ? `${label} ${index + 1}` : label;
  }
  function updateSection(patch: (s: SectionData) => SectionData) {
    setPage((p) =>
      !p.sections[selected]
        ? p
        : {
            ...p,
            sections: {
              ...p.sections,
              [selected]: patch(p.sections[selected]),
            },
          },
    );
  }
  const field = (key: string, value: string) =>
    updateSection((s) => ({ ...s, fields: { ...s.fields, [key]: value } }));
  function insert(kind: string, before?: string) {
    const id = `copy-${crypto.randomUUID()}`;
    setPage((p) => insertBlock(p, kind, id, before));
    select(id);
  }
  function resetDrag() {
    setTarget("");
    setDragged("");
  }
  function dropOn(key: string) {
    if (!dragged || pending) return;
    if (Object.hasOwn(blocks, dragged)) insert(dragged, key);
    else {
      setPage((p) => reorderSection(p, dragged, key));
      select(dragged);
    }
    resetDrag();
  }
  const previewLinks = props.links.map((link) =>
    link.href === props.publicHref ? { ...link, title: page.title } : link,
  );
  if (!props.post && !previewLinks.some((l) => l.href === props.publicHref))
    previewLinks.push({ href: props.publicHref, title: page.title });
  return (
    <div className="editor" data-panel={panel} data-focus={focus}>
      <header className="editor-top">
        <div className="flex min-w-0 items-center gap-2">
          <a href={props.base} className="tool" aria-label="Back" title="Back">
            <ChevronLeft size={19} />
          </a>
          <span className="hidden max-w-36 truncate font-semibold lg:block">
            {props.demo ? "Playground" : props.settings.name}
          </span>
          <span className="hidden text-zinc-300 lg:block">/</span>
          <label className="relative flex min-w-0 items-center">
            <select
              className="max-w-32 cursor-pointer appearance-none truncate rounded-md py-2 pr-5 pl-1 font-medium hover:bg-paper"
              aria-label="Switch page"
              value={props.slug}
              onChange={(e) =>
                window.location.assign(
                  props.demo
                    ? `/preview?industry=${props.industry}&template=${props.template}&page=${e.target.value}`
                    : `${props.base}/edit/${e.target.value}`,
                )
              }
            >
              {props.pages.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-1"
            />
          </label>
          <div className="hidden gap-1 border-l border-line pl-2 md:flex">
            <button
              type="button"
              className="tool"
              aria-label="Undo"
              title="Undo"
              disabled={!past.length || pending}
              onClick={() => travel(true)}
            >
              <Undo2 size={16} />
            </button>
            <button
              type="button"
              className="tool"
              aria-label="Redo"
              title="Redo"
              disabled={!future.length || pending}
              onClick={() => travel(false)}
            >
              <Redo2 size={16} />
            </button>
          </div>
        </div>
        <Devices device={device} change={setDevice} />
        <div className="flex items-center justify-end gap-2">
          <output className="mr-1 hidden items-center gap-1 text-xs text-muted xl:flex">
            {!dirty && notice && <Check size={13} />}
            {props.demo
              ? "Sample site"
              : dirty
                ? "Unsaved"
                : notice ||
                  (draft
                    ? "Draft saved"
                    : live.enabled
                      ? "Live"
                      : "Unpublished")}
          </output>
          <button
            type="button"
            className="tool"
            title={focus ? "Exit preview" : "Responsive preview"}
            aria-label={focus ? "Exit preview" : "Responsive preview"}
            aria-pressed={focus}
            onClick={() => setFocus(!focus)}
          >
            {focus ? <X size={18} /> : <MonitorPlay size={18} />}
          </button>
          {props.demo ? (
            <a
              className="button"
              download={`${props.slug}.json`}
              href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(page, null, 2))}`}
            >
              <Download size={15} />
              Export JSON
            </a>
          ) : (
            <>
              <button
                type="button"
                className="button-light"
                onClick={() => void save("draft")}
                disabled={pending || !dirty}
              >
                {draft && !dirty ? "Draft saved" : "Save draft"}
              </button>
              <button
                type="button"
                className="button"
                disabled={!canPublish || pending}
                onClick={() => void save("page")}
              >
                {pending ? "Saving…" : "Publish"}
              </button>
            </>
          )}
        </div>
      </header>
      {error && (
        <p className="editor-error" role="alert">
          {error}
        </p>
      )}
      <div className="mobile-tabs">
        {["layers", "canvas", "inspector"].map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={panel === key}
            onClick={() => setPanel(key)}
          >
            {humanize(key)}
          </button>
        ))}
        <button
          type="button"
          disabled={!past.length || pending}
          aria-label="Undo change"
          onClick={() => travel(true)}
        >
          <Undo2 size={16} />
        </button>
        <button
          type="button"
          disabled={!future.length || pending}
          aria-label="Redo change"
          onClick={() => travel(false)}
        >
          <Redo2 size={16} />
        </button>
      </div>
      <div className="editor-body">
        <aside className="layers editor-side">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-semibold">
              <Layers3 size={16} />
              Sections
            </h2>
            <button
              type="button"
              className="tool"
              title="Insert section"
              aria-label="Insert section"
              aria-expanded={adding}
              onClick={() => setAdding(!adding)}
            >
              {adding ? <X size={17} /> : <Plus size={17} />}
            </button>
          </div>
          {adding && (
            <div className="my-3 grid grid-cols-2 gap-1.5">
              {Object.entries(blocks).map(([kind, item]) => {
                const Icon = blockIcons[kind];
                return (
                  <button
                    key={kind}
                    type="button"
                    className="insert-tile"
                    disabled={pending || order.length >= 100}
                    draggable={order.length < 100 && !pending}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", kind);
                      setDragged(kind);
                    }}
                    onDragEnd={resetDrag}
                    onClick={() => insert(kind)}
                  >
                    <Icon size={19} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
          <ul className="my-3 space-y-1">
            {order.map((key, i) => (
              <li
                key={key}
                className={cn("layer-row", target === key && "drop-target")}
                data-active={selected === key}
                onDragOver={(e) => {
                  if (dragged) {
                    e.preventDefault();
                    setTarget(key);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  dropOn(key);
                }}
              >
                <span
                  aria-hidden
                  draggable={!pending}
                  className="cursor-grab text-muted"
                  title="Drag to reorder"
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", key);
                    setDragged(key);
                  }}
                  onDragEnd={resetDrag}
                >
                  <GripVertical size={15} />
                </span>
                <button
                  type="button"
                  className="flex-1 truncate py-2 text-left font-medium"
                  aria-pressed={selected === key}
                  onClick={() => select(key)}
                >
                  {labelFor(key)}
                </button>
                {!page.sections[key].enabled && <EyeOff size={13} />}
                <button
                  type="button"
                  className="tool"
                  aria-label={`Move ${labelFor(key)} up`}
                  disabled={i === 0 || pending}
                  onClick={() =>
                    setPage((p) => reorderSection(p, key, order[i - 1]))
                  }
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={`Move ${labelFor(key)} down`}
                  disabled={i === order.length - 1 || pending}
                  onClick={() =>
                    setPage((p) => reorderSection(p, key, order[i + 1]))
                  }
                >
                  <ArrowDown size={13} />
                </button>
              </li>
            ))}
          </ul>
          {!adding && (
            <button
              className="button-light w-full"
              type="button"
              onClick={() => setAdding(true)}
            >
              <Plus size={15} />
              Add section
            </button>
          )}
          {page.removed?.map((key) => (
            <button
              key={key}
              type="button"
              disabled={pending || order.length >= 100}
              className="button-light mt-2 w-full"
              onClick={() => {
                setPage((p) => restoreSection(p, key, props.definition));
                select(key);
              }}
            >
              Restore {humanize(key)}
            </button>
          ))}
          <div className="mt-5 grid gap-2 border-t border-line pt-4">
            <button
              type="button"
              className="side-link"
              onClick={() => select("")}
            >
              <Settings2 size={16} />
              Page settings
            </button>
            {live.enabled && !props.demo && (
              <a
                href={props.publicHref}
                className="side-link"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} />
                Open live page
              </a>
            )}
            {draft && (
              <button
                type="button"
                className="side-link"
                disabled={pending}
                onClick={() => void save("discard-draft")}
              >
                Discard draft
              </button>
            )}
            {props.demo && (
              <p className="text-xs leading-5 text-muted">
                Try the tools here. Export your edits before leaving this sample
                page.
              </p>
            )}
          </div>
        </aside>
        <main className="editor-stage">
          <div className="flex items-center justify-center gap-2 pb-3 text-xs text-muted">
            <LayoutTemplate size={14} />
            {["Desktop · 1200", "Tablet · 768", "Phone · 390"][device]} px
          </div>
          <div className="relative min-h-0 flex-1">
            {order.some((id) => visible(page.sections[id])) ? (
              <PagePreview
                {...props}
                page={page}
                device={device}
                base={`/${props.id}`}
                links={previewLinks}
                current={props.publicHref}
                selected={focus ? undefined : selected}
                select={focus ? undefined : select}
                dropOn={dragged ? dropOn : undefined}
              />
            ) : (
              <div className="grid h-full place-content-center justify-items-center gap-4 rounded-md bg-white">
                <FileText size={32} className="text-muted" />
                <h2 className="text-lg font-semibold">Start with a section</h2>
                <button
                  type="button"
                  className="button"
                  onClick={() => {
                    setFocus(false);
                    setPanel("layers");
                    setAdding(true);
                  }}
                >
                  Add section
                </button>
              </div>
            )}
          </div>
        </main>
        <aside className="inspector editor-side">
          <fieldset className="min-w-0 space-y-4" disabled={pending}>
            {section && spec ? (
              <div key={selected} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="flex min-w-0 items-center gap-2 font-semibold">
                    <SlidersHorizontal size={16} />
                    {labelFor(selected)}
                  </h2>
                  <div className="flex">
                    <button
                      type="button"
                      className="tool"
                      aria-label={
                        section.enabled ? "Hide section" : "Show section"
                      }
                      title={section.enabled ? "Hide section" : "Show section"}
                      onClick={() =>
                        updateSection((s) => ({ ...s, enabled: !s.enabled }))
                      }
                    >
                      {section.enabled ? (
                        <Eye size={16} />
                      ) : (
                        <EyeOff size={16} />
                      )}
                    </button>
                    <button
                      type="button"
                      className="tool"
                      title="Duplicate section"
                      aria-label="Duplicate section"
                      disabled={order.length >= 100}
                      onClick={() => {
                        const id = `copy-${crypto.randomUUID()}`;
                        setPage((p) => duplicateSection(p, selected, id));
                        select(id);
                      }}
                    >
                      <Copy size={15} />
                    </button>
                    <button
                      type="button"
                      className="tool"
                      title="Delete section"
                      aria-label="Delete section"
                      onClick={() => {
                        setPage((p) => removeSection(p, selected));
                        setSelected(order[indexAfter(order, selected)] || "");
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                {!visible(section) && (
                  <p className="notice">
                    {section.enabled
                      ? "Add content to show this section."
                      : "This section is hidden."}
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
                        urlOnly={props.demo}
                      />
                    );
                  if (type === "color")
                    return (
                      <div key={key} className="space-y-2">
                        <label className="block font-medium" htmlFor={key}>
                          {label}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            aria-label={`Choose ${label}`}
                            className="size-9 shrink-0 cursor-pointer rounded-md border border-line p-1"
                            value={
                              /^#[0-9a-f]{6}$/i.test(value) ? value : "#ffffff"
                            }
                            onChange={(e) => field(key, e.target.value)}
                          />
                          <input
                            id={key}
                            className="control"
                            maxLength={7}
                            placeholder="Default"
                            value={value}
                            onChange={(e) => field(key, e.target.value)}
                          />
                          <button
                            type="button"
                            className="tool"
                            title="Reset color"
                            aria-label="Reset color"
                            disabled={!value}
                            onClick={() => field(key, "")}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </div>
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
                          type === "url" ? "/services or https://…" : undefined
                        }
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

                  <div className="grid grid-cols-2 gap-2">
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
                            value={
                              classes.find((c) => values.includes(c)) || ""
                            }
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
                            <option value="">Default</option>
                            {choices.map((option) => (
                              <option key={option} value={option}>
                                {humanize(
                                  option.replace(
                                    /^(font|text|bg|rounded|border|shadow|p|mt|min-h)-/,
                                    "",
                                  ),
                                )}
                              </option>
                            ))}
                          </select>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-semibold">Page settings</h2>
                <label className="block font-medium">
                  Page title
                  <input
                    className="control mt-2"
                    value={page.title}
                    maxLength={80}
                    required
                    onChange={(e) =>
                      setPage((p) => ({ ...p, title: e.target.value }))
                    }
                  />
                </label>
                <label className="block font-medium">
                  Search description
                  <textarea
                    className="control mt-2"
                    rows={5}
                    value={page.description}
                    maxLength={300}
                    onChange={(e) =>
                      setPage((p) => ({ ...p, description: e.target.value }))
                    }
                  />
                </label>
                <p className="text-muted">
                  Use the dashboard to hide a published page.
                </p>
              </>
            )}
          </fieldset>
        </aside>
      </div>
    </div>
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
