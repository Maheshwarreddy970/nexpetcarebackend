"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import { templateFor } from "@/lib/catalog";
import { CustomPageView } from "./blocks";
import type { PageData, Settings } from "@/lib/model";
import { TenantFrame } from "./tenant-frame";

const devices = [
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
  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setBox({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }),
    );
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
    const node = selected ? mount.ownerDocument.getElementById(selected) : null;
    if (node) {
      node.dataset.selected = "true";
      if (
        node.getBoundingClientRect().top >
          mount.ownerDocument.documentElement.clientHeight ||
        node.getBoundingClientRect().bottom < 0
      )
        node.scrollIntoView({ block: "nearest" });
    }
    mount.classList.toggle("selectable", !!select);
    const onClick = (event: MouseEvent) => {
      const block = (event.target as HTMLElement).closest<HTMLElement>(
        "#content [id]",
      );
      if (block && Object.hasOwn(page.sections, block.id)) select?.(block.id);
    };
    mount.addEventListener("click", onClick);
    return () => {
      if (node) delete node.dataset.selected;
      mount.removeEventListener("click", onClick);
    };
  }, [mount, selected, select, page.sections]);
  useEffect(() => {
    if (!mount || !dropOn) return;
    let target: HTMLElement | null = null;
    const clear = () => {
      if (target) delete target.dataset.drop;
      target = null;
    };
    const drag = (event: DragEvent) => {
      const next = (event.target as HTMLElement).closest<HTMLElement>(
        "#content > [id]",
      );
      if (target !== next) clear();
      if (!next || !Object.hasOwn(page.sections, next.id)) return;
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
  const scale = Math.min(1, box.width / viewport.width) || 1;
  return (
    <div ref={scroller} className="absolute inset-0 overflow-hidden">
      {box.width > 0 && (
        <div
          className="t-resize mx-auto h-full overflow-hidden rounded-md bg-white shadow-sm"
          style={{ width: viewport.width * scale }}
        >
          <iframe
            loading={select ? "eager" : "lazy"}
            title={`${viewport.name} preview`}
            srcDoc="<!doctype html><html lang='en'><head><title>Website preview</title><meta name='viewport' content='width=device-width, initial-scale=1'></head><body></body></html>"
            style={{
              width: viewport.width,
              height: Math.ceil(box.height / scale),
              transform: `scale(${scale})`,
            }}
            className="origin-top-left border-0"
            onLoad={(e) => loadFrame(e.currentTarget)}
          />
          {mount &&
            createPortal(
              <TenantFrame
                Page={Page}
                page={page}
                settings={settings}
                links={links}
                base={base}
                preview
                current={current}
              />,
              mount,
            )}
        </div>
      )}
    </div>
  );
}
