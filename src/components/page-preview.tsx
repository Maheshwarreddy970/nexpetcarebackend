"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import {
  Monitor,
  Tablet,
  Smartphone,
  Minus,
  Plus,
  Maximize,
} from "lucide-react";
import { templateFor } from "@/lib/catalog";
import { CustomPageView } from "./blocks";
import { visible, type PageData, type Settings } from "@/lib/model";
import { TenantFrame } from "./tenant-frame";

export const devices = [
  { name: "Desktop", width: 1200, icon: Monitor },
  { name: "Tablet", width: 768, icon: Tablet },
  { name: "Phone", width: 390, icon: Smartphone },
];
export function Devices({
  device,
  change,
}: {
  device: number;
  change: (index: number) => void;
}) {
  return (
    <fieldset className="device-switch" aria-label="Responsive preview">
      <span
        className="device-pill"
        style={{ transform: `translateX(${device * 100}%)` }}
      />
      {devices.map(({ name, icon: Icon, width }, index) => (
        <button
          type="button"
          key={name}
          className="tool"
          aria-pressed={device === index}
          aria-label={name}
          title={`${name} · ${width}px`}
          onClick={() => change(index)}
        >
          <Icon size={17} />
        </button>
      ))}
    </fieldset>
  );
}
export type Measurement = { id: string; width: number; height: number };
type Measure = (size: Measurement | null) => void;

function Ruler({
  length,
  vertical = false,
}: {
  length: number;
  vertical?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={vertical ? "ruler vertical" : "ruler horizontal"}
    >
      {Array.from({ length: Math.ceil(length / 100) }, (_, i) => i * 100).map(
        (n) => (
          <span key={n}>{n}</span>
        ),
      )}
    </div>
  );
}

// The outline lives in the same scrolling document as the selected section.
function Selection({
  mount,
  selected,
  scale,
  measure,
}: {
  mount: HTMLElement;
  selected: string;
  scale: number;
  measure: Measure;
}) {
  const [rect, setRect] = useState<DOMRect>();
  useLayoutEffect(() => {
    const doc = mount.ownerDocument;
    const el = doc.getElementById(selected);
    if (!el) {
      measure(null);
      return;
    }
    let last: DOMRect | undefined;
    const update = () => {
      const box = el.getBoundingClientRect();
      const next = new DOMRect(
        box.x + doc.documentElement.scrollLeft,
        box.y + doc.documentElement.scrollTop,
        box.width,
        box.height,
      );
      const resized =
        !last || last.width !== next.width || last.height !== next.height;
      if (last && !resized && last.x === next.x && last.y === next.y) return;
      last = next;
      setRect(next);
      if (resized)
        measure({
          id: selected,
          width: Math.round(box.width),
          height: Math.round(box.height),
        });
    };
    // Reordering layers or editing their margins can move the selection
    // without resizing it.
    const positions = new MutationObserver(update);
    const content = doc.getElementById("content");
    if (content)
      positions.observe(content, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "style"],
      });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    // Earlier sections can change height when an image or font loads.
    for (const sibling of el.parentElement?.children ?? []) {
      if (sibling === el) break;
      observer.observe(sibling);
    }
    const header = mount.querySelector(".tenant-site > header");
    if (header) observer.observe(header);
    update();
    return () => {
      observer.disconnect();
      positions.disconnect();
    };
  }, [mount, selected, measure]);
  if (!rect) return null;
  return (
    <div
      aria-hidden
      className="selection-box"
      style={
        {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          "--unit": `${1 / scale}px`,
        } as CSSProperties
      }
    >
      <i />
      <i />
      <i />
      <i />
      <span>
        {Math.round(rect.width)} × {Math.round(rect.height)}
      </span>
    </div>
  );
}

// A template can wrap its sections or contain other elements with IDs.
function sectionAt(
  event: MouseEvent | DragEvent,
  sections: PageData["sections"],
) {
  let element = event.target as HTMLElement | null;
  const content = element?.closest("#content");
  if (!content) return null;
  while (element && element !== content) {
    if (element.id && Object.hasOwn(sections, element.id)) return element;
    element = element.parentElement;
  }
  return null;
}

export type PreviewProps = {
  industry: string;
  template: string;
  slug: string;
  base: string;
  page: PageData;
  settings: Settings;
  links: { title: string; href: string }[];
  custom?: boolean;
  device: number;
  onMeasure?: Measure;
  selected?: string;
  select?: (id: string) => void;
  current?: string;
  dropOn?: (key: string) => void;
};
export function PagePreview({
  industry,
  template,
  slug,
  base,
  page,
  settings,
  links,
  custom,
  device,
  onMeasure,
  selected,
  select,
  current,
  dropOn,
}: PreviewProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [mount, setMount] = useState<HTMLElement>();
  const Page = custom
    ? CustomPageView
    : templateFor(industry, template)?.pages[slug]?.Component;
  const viewport = devices[device];
  const [zoom, setZoom] = useState<number>();
  const canvas = !!onMeasure;
  const selectedVisible =
    !!selected && !!page.sections[selected] && visible(page.sections[selected]);
  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width || !entry.contentRect.height) return;
      setBox({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const loadFrame = useCallback((frame: HTMLIFrameElement) => {
    const doc = frame.contentDocument;
    if (!doc) return;
    for (const sheet of document.querySelectorAll<
      HTMLLinkElement | HTMLStyleElement
    >('link[rel="stylesheet"],style')) {
      const clone = sheet.cloneNode(true) as HTMLLinkElement | HTMLStyleElement;
      if (sheet instanceof HTMLLinkElement)
        (clone as HTMLLinkElement).href = sheet.href;
      doc.head.appendChild(clone);
    }
    doc.addEventListener("click", (e) => {
      if ((e.target as HTMLElement)?.closest("a")) e.preventDefault();
    });
    setMount(doc.body);
  }, []);
  useEffect(() => {
    if (!mount) return;
    const node = selectedVisible
      ? mount.ownerDocument.getElementById(selected)
      : null;
    if (node) {
      node.dataset.selected = "true";
      if (
        node.getBoundingClientRect().top >
          mount.ownerDocument.documentElement.clientHeight ||
        node.getBoundingClientRect().bottom < 0
      )
        mount.ownerDocument.defaultView?.scrollTo(
          0,
          node.getBoundingClientRect().top +
            mount.ownerDocument.documentElement.scrollTop,
        );
    }
    return () => {
      if (node) delete node.dataset.selected;
    };
  }, [mount, selected, selectedVisible]);
  useEffect(() => {
    if (!mount) return;
    mount.classList.toggle("selectable", !!select);
    if (!select) return;
    const onClick = (event: MouseEvent) => {
      const block = sectionAt(event, page.sections);
      if (block) select(block.id);
    };
    mount.addEventListener("click", onClick);
    return () => {
      mount.removeEventListener("click", onClick);
    };
  }, [mount, select, page.sections]);
  useEffect(() => {
    if (!mount || !dropOn) return;
    let target: HTMLElement | null = null;
    const clear = () => {
      if (target) delete target.dataset.drop;
      target = null;
    };
    const drag = (event: DragEvent) => {
      const next = sectionAt(event, page.sections);
      if (target !== next) clear();
      if (!next) return;
      event.preventDefault();
      target = next;
      target.dataset.drop = "true";
      if (event.type === "drop") {
        dropOn(next.id);
        clear();
      }
    };
    mount.addEventListener("dragover", drag);
    mount.addEventListener("drop", drag);
    return () => {
      clear();
      mount.removeEventListener("dragover", drag);
      mount.removeEventListener("drop", drag);
    };
  }, [mount, dropOn, page.sections]);
  if (!Page) return null;
  const fit = Math.min(1, box.width / viewport.width) || 1;
  const scale = zoom ?? fit;
  const width = viewport.width * scale;
  const height = Math.ceil(box.height / scale);
  const percent = Math.round(scale * 100);
  return (
    <>
      {canvas && (
        <>
          <Ruler length={box.width + 100} />
          <Ruler vertical length={box.height + 120} />
          <div className="artboard-caption" style={{ maxWidth: width }}>
            <span className="truncate">
              {page.title} — {viewport.name}
            </span>
            {!!height && (
              <span>
                {viewport.width} × {height}
              </span>
            )}
          </div>
        </>
      )}
      <div
        ref={scroller}
        className={canvas ? "artboard" : "absolute inset-0 overflow-hidden"}
      >
        {box.width > 0 && (
          <div
            className="t-resize mx-auto h-full overflow-hidden rounded-md bg-white shadow-sm"
            style={{ width }}
          >
            <iframe
              loading={select ? "eager" : "lazy"}
              title={`${viewport.name} preview`}
              srcDoc="<!doctype html><html lang='en'><head><title>Website preview</title><meta name='viewport' content='width=device-width, initial-scale=1'></head><body></body></html>"
              style={{
                width: viewport.width,
                height,
                transform: `scale(${scale})`,
              }}
              className="origin-top-left border-0"
              onLoad={(e) => loadFrame(e.currentTarget)}
            />
            {mount &&
              createPortal(
                <>
                  <TenantFrame
                    Page={Page}
                    page={page}
                    settings={settings}
                    links={links}
                    base={base}
                    preview
                    current={current}
                  />
                  {selectedVisible && selected && onMeasure && (
                    <Selection
                      key={selected}
                      mount={mount}
                      selected={selected}
                      scale={scale}
                      measure={onMeasure}
                    />
                  )}
                </>,
                mount,
              )}
          </div>
        )}
      </div>
      {canvas && (
        <div className="zoom-controls">
          <button
            type="button"
            className="tool"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={percent <= 15}
            onClick={() => setZoom(Math.max(15, percent - 10) / 100)}
          >
            <Minus size={13} />
          </button>
          <button
            type="button"
            className="zoom-value"
            title="Actual size"
            aria-label="Actual size"
            onClick={() => setZoom(1)}
          >
            {percent}%
          </button>
          <button
            type="button"
            className="tool"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={percent >= 200}
            onClick={() => setZoom(Math.min(200, percent + 10) / 100)}
          >
            <Plus size={13} />
          </button>
          <button
            type="button"
            className="tool"
            aria-label="Fit to canvas"
            title="Fit to canvas"
            onClick={() => setZoom(undefined)}
          >
            <Maximize size={13} />
          </button>
        </div>
      )}
    </>
  );
}
