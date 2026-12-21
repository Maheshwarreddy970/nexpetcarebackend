"use client";

import { Fragment, useEffect, useRef, useState } from "react";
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
  Component,
  Frame,
  ArrowUpRight,
  RotateCcw,
  Link2,
  Palette,
  Layers3,
  MonitorPlay,
  X,
  LayoutGrid,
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
import {
  Devices,
  devices,
  PagePreview,
  type Measurement,
} from "./page-preview";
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
  embedded?: boolean;
};
const blockIcons: Record<string, typeof Type> = {
  hero: PanelTop,
  services: LayoutGrid,
  contact: FileText,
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
      props.embedded ||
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
      if (raw && template) {
        const restored = validatePage(template, props.slug, JSON.parse(raw));
        setHistory({ past: [], page: restored, future: [] });
        const first = sectionOrder(restored)[0];
        setSelected(first || "");
        setAdding(!first);
      }
    } catch {
      /* Fall back to the starter content when storage is unavailable. */
    }
  }, [props.embedded, props.demo, props.industry, props.template, props.slug]);
  const [saved, setSaved] = useState(props.initial);
  const [live, setLive] = useState(props.live);
  const [draft, setDraft] = useState(props.hasDraft);
  const [selected, setSelected] = useState(sectionOrder(page)[0] || "");
  const [device, setDevice] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(max-width:650px)").matches) setDevice(2);
  }, []);
  const inspector = useRef<HTMLElement>(null);
  const [measurement, setMeasurement] = useState<Measurement | null>(null);
  const [collapsed, setCollapsed] = useState(false);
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
      if (
        props.embedded &&
        !(e.target instanceof Element && e.target.closest(".showcase"))
      )
        return;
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
    setCollapsed(false);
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
    if (pending || order.length >= 100) return;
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
  function focusField(key: string) {
    setPanel("inspector");
    requestAnimationFrame(() => {
      const fields =
        inspector.current?.querySelectorAll<HTMLElement>("[data-field]");
      const group = Array.from(fields ?? []).find(
        (node) => node.dataset.field === key,
      );
      const input = group?.querySelector<HTMLElement>(
        "input:not([type=file],[type=color]),textarea",
      );
      input?.focus();
      input?.scrollIntoView({ block: "nearest" });
    });
  }
  const pageHref = (slug: string) =>
    props.demo
      ? `/preview?industry=${props.industry}&template=${props.template}&page=${slug}`
      : `${props.base.split("#")[0]}/edit/${slug}`;
  const SelectionIcon = blockIcons[sectionKind(page, selected)] || Layers3;
  const size =
    measurement?.id === selected && section && visible(section)
      ? measurement
      : null;
  const previewLinks = props.links.map((link) =>
    link.href === props.publicHref ? { ...link, title: page.title } : link,
  );
  if (
    !props.embedded &&
    !props.post &&
    !previewLinks.some((l) => l.href === props.publicHref)
  )
    previewLinks.push({ href: props.publicHref, title: page.title });
  const Canvas = props.embedded ? "div" : "main";
  return (
    <div className="editor" data-panel={panel} data-focus={focus}>
      <header className="editor-top">
        <div className="flex min-w-0 items-center gap-2">
          {props.embedded ? (
            <span className="window-dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          ) : (
            <a
              href={props.base}
              className="tool"
              aria-label="Back"
              title="Back"
            >
              <ChevronLeft size={19} />
            </a>
          )}
          <span className="hidden max-w-28 truncate text-muted lg:block">
            {props.settings.name}
          </span>
          <span className="hidden text-zinc-300 lg:block">/</span>
          {props.pages.length === 1 ? (
            <span className="page-picker truncate font-medium">
              {page.title || "Untitled"}
            </span>
          ) : (
            <label className="page-picker relative flex min-w-0 items-center">
              <select
                className="max-w-32 cursor-pointer appearance-none truncate rounded-md py-2 pr-5 pl-1 font-medium hover:bg-paper"
                aria-label="Switch page"
                value={props.slug}
                onChange={(e) =>
                  window.location.assign(pageHref(e.target.value))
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
          )}
          <span className="template-badge">
            {props.custom ? (props.post ? "post" : "custom") : props.template}
          </span>
          <div className="history-controls">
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
        <div className="editor-tools">
          {!focus && (
            <div className="design-tools">
              <button
                type="button"
                className="tool"
                aria-label="Select layers"
                title="Select layers"
                aria-pressed={!adding}
                onClick={() => {
                  setAdding(false);
                  setPanel("canvas");
                  setCollapsed(false);
                }}
              >
                <MousePointer2 size={16} fill="currentColor" />
              </button>
              <button
                type="button"
                className="tool"
                title="Insert section"
                aria-label="Insert section"
                aria-pressed={adding}
                onClick={() => {
                  setPanel("layers");
                  setAdding(!adding);
                }}
              >
                <Component size={17} />
              </button>
              <button
                type="button"
                className="tool"
                aria-label="Insert text"
                title="Insert text"
                disabled={pending || order.length >= 100}
                onClick={() => insert("block-text")}
              >
                <Type size={16} />
              </button>
              <button
                type="button"
                className="tool"
                aria-label="Insert image"
                title="Insert image"
                disabled={pending || order.length >= 100}
                onClick={() => insert("block-image")}
              >
                <ImageIcon size={16} />
              </button>
            </div>
          )}
          <Devices
            device={device}
            change={(index) => {
              setDevice(index);
              setPanel("canvas");
            }}
          />
        </div>
        <div className="flex items-center justify-end gap-2">
          {!props.embedded && (
            <output className="editor-status">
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
          )}
          {props.embedded && (
            <button
              type="button"
              className="tool"
              title="Reset sample"
              aria-label="Reset sample"
              onClick={() => {
                setPage(() => props.initial);
                setSelected(sectionOrder(props.initial)[0]);
                setDevice(
                  window.matchMedia("(max-width:650px)").matches ? 2 : 0,
                );
                setPanel("canvas");
                setAdding(false);
                setFocus(false);
              }}
            >
              <RotateCcw size={15} />
            </button>
          )}
          <button
            type="button"
            className="tool preview-mode"
            title={focus ? "Exit preview" : "Responsive preview"}
            aria-label={focus ? "Exit preview" : "Responsive preview"}
            aria-pressed={focus}
            onClick={() => setFocus(!focus)}
          >
            {focus ? <X size={18} /> : <MonitorPlay size={18} />}
          </button>
          {props.embedded ? (
            <a
              className="button"
              href="/preview?sample=wayfare"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    "ownable:wayfare",
                    JSON.stringify(page),
                  );
                } catch {
                  /* Storage may be unavailable in private browsing. */
                }
              }}
            >
              Open editor <ArrowUpRight size={14} />
            </a>
          ) : props.demo ? (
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
        <aside className="layers editor-side" aria-label="Site structure">
          <div className="structure-tabs">
            <button
              type="button"
              aria-pressed={!adding}
              onClick={() => setAdding(false)}
            >
              Layers
            </button>
            <button
              type="button"
              aria-pressed={adding}
              onClick={() => setAdding(true)}
            >
              Assets
            </button>
          </div>
          {!adding ? (
            <nav className="editor-pages" aria-label="Site pages">
              <h2 className="micro-label">Pages</h2>
              <div>
                {props.pages.map((p) =>
                  p.slug === props.slug ? (
                    <span key={p.slug} aria-current="page">
                      <FileText size={14} />
                      <span className="truncate">
                        {page.title || "Untitled"}
                      </span>
                      <Check size={13} className="ml-auto" />
                    </span>
                  ) : (
                    <a key={p.slug} href={pageHref(p.slug)}>
                      <FileText size={14} />
                      <span className="truncate">{p.title}</span>
                    </a>
                  ),
                )}
              </div>
            </nav>
          ) : (
            <div className="editor-assets">
              <h2 className="micro-label">Sections</h2>
              <div className="grid grid-cols-2 gap-1.5">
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
              <p className="asset-hint">
                Choose a section to add it
                <span className="hidden min-[1001px]:inline">
                  {" "}
                  or drag it onto the canvas
                </span>
                .
              </p>
            </div>
          )}
          <div className="layer-tree">
            <h2 className="micro-label">Layers</h2>
            <button
              type="button"
              className="frame-title"
              aria-expanded={!collapsed}
              onClick={() => setCollapsed(!collapsed)}
            >
              <ChevronDown size={13} />
              <Frame size={13} />
              <span className="truncate">
                {page.title || "Untitled"} — {devices[device].name}
              </span>
            </button>
            <ul hidden={collapsed}>
              {order.map((key, i) => {
                const Icon = blockIcons[sectionKind(page, key)] || Layers3;
                return (
                  <Fragment key={key}>
                    <li
                      className={cn(
                        "layer-row",
                        target === key && "drop-target",
                      )}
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
                        className="layer-name"
                        aria-pressed={selected === key}
                        onClick={() => select(key)}
                      >
                        <Icon size={14} />
                        <span className="truncate">{labelFor(key)}</span>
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
                    {selected === key && spec && !adding && (
                      <li className="layer-fields">
                        {Object.entries(spec.fields).map(([field, type]) => {
                          const FieldIcon =
                            type === "image"
                              ? ImageIcon
                              : type === "url"
                                ? Link2
                                : type === "color"
                                  ? Palette
                                  : Type;
                          return (
                            <button
                              key={field}
                              type="button"
                              aria-label={`Edit ${humanize(field)}`}
                              onClick={() => focusField(field)}
                            >
                              <FieldIcon size={13} />
                              <span className="truncate">
                                {humanize(field)}
                              </span>
                            </button>
                          );
                        })}
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ul>
            {!adding && (
              <button
                className="button-light add-section"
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
          </div>
          <div className="editor-links">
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
            {props.demo && !props.embedded && (
              <p className="text-xs leading-5 text-muted">
                Try the tools here. Export your edits before leaving this sample
                page.
              </p>
            )}
          </div>
          <div className="component-count">
            <Component size={15} />
            {order.length} {order.length === 1 ? "section" : "sections"}
          </div>
        </aside>
        <Canvas className="editor-stage" aria-label="Website canvas">
          {order.some((id) => visible(page.sections[id])) ? (
            <PagePreview
              {...props}
              onMeasure={setMeasurement}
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
            <div className="empty-canvas">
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
        </Canvas>
        <aside
          className="inspector editor-side"
          aria-label="Properties"
          ref={inspector}
        >
          <fieldset className="min-w-0 space-y-4" disabled={pending}>
            {section && spec ? (
              <div key={selected}>
                <div className="inspector-header">
                  <h2 className="flex min-w-0 items-center gap-2 font-semibold">
                    <SelectionIcon size={20} />
                    <span className="truncate">{labelFor(selected)}</span>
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
                {visible(section) && (
                  <div className="inspector-group">
                    <h3 className="micro-label">Size</h3>
                    <div className="section-size">
                      <span>
                        W <strong>{size?.width ?? "—"}</strong>
                      </span>
                      <span>
                        H <strong>{size?.height ?? "—"}</strong>
                      </span>
                    </div>
                  </div>
                )}
                <div className="inspector-group properties">
                  <h3 className="micro-label">Properties</h3>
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
                        <div key={key} data-field={key}>
                          <ImageField
                            label={label}
                            value={value}
                            industry={props.industry}
                            id={props.id}
                            change={(url) => field(key, url)}
                            disabled={pending}
                            urlOnly={props.demo}
                          />
                        </div>
                      );
                    if (type === "color")
                      return (
                        <div key={key} data-field={key} className="space-y-1">
                          <label className="block font-medium" htmlFor={key}>
                            {label}
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              aria-label={`Choose ${label}`}
                              className="size-9 shrink-0 cursor-pointer rounded-md border border-line p-1"
                              value={
                                /^#[0-9a-f]{6}$/i.test(value)
                                  ? value
                                  : "#ffffff"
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
                        <label
                          key={key}
                          data-field={key}
                          className="block font-medium"
                        >
                          {label}
                          <textarea
                            className="control mt-2"
                            rows={3}
                            maxLength={5000}
                            value={value}
                            onChange={(e) => field(key, e.target.value)}
                          />
                        </label>
                      );
                    return (
                      <label
                        key={key}
                        data-field={key}
                        className="block font-medium"
                      >
                        {label}
                        <input
                          className="control mt-2"
                          placeholder={
                            type === "url"
                              ? "/services or https://…"
                              : undefined
                          }
                          maxLength={type === "url" ? 2048 : 5000}
                          value={value}
                          onChange={(e) => field(key, e.target.value)}
                        />
                      </label>
                    );
                  })}
                </div>
                <div className="inspector-group space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="micro-label">Appearance</h3>
                    <label className="flex items-center gap-1 font-medium">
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
              <div className="inspector-group space-y-4">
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
              </div>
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
