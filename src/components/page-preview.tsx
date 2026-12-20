"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { templateFor } from "@/lib/catalog";
import type { PageData, Settings } from "@/lib/model";
import { TenantFrame } from "@/components/tenant-frame";

const devices = [
  { name: "Desktop", width: 1152 },
  { name: "Tablet", width: 768 },
  { name: "Phone", width: 390 },
];
export function PagePreview({
  industry,
  template,
  slug,
  base,
  page,
  settings,
  links,
}: {
  industry: string;
  template: string;
  slug: string;
  base: string;
  page: PageData;
  settings: Settings;
  links: { title: string; href: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [device, setDevice] = useState(devices[0]);
  const [width, setWidth] = useState(devices[0].width);
  const [mount, setMount] = useState<HTMLElement>();
  const Page = templateFor(industry, template)?.pages[slug]?.Component;
  useEffect(() => {
    if (!open || !scroller.current) return;
    const node = scroller.current;
    const measure = () => setWidth(node.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open]);
  const loadFrame = useCallback((frame: HTMLIFrameElement) => {
    const doc = frame.contentDocument;
    if (!doc) return;
    doc.documentElement.lang = "en";
    doc.title = "Responsive website preview";
    for (const sheet of document.querySelectorAll<
      HTMLLinkElement | HTMLStyleElement
    >('link[rel="stylesheet"],style')) {
      const clone = sheet.cloneNode(true) as HTMLLinkElement | HTMLStyleElement;
      if (sheet instanceof HTMLLinkElement)
        (clone as HTMLLinkElement).href = sheet.href;
      doc.head.appendChild(clone);
    }
    doc.addEventListener("click", (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.("a")) event.preventDefault();
    });
    setMount(doc.body);
  }, []);
  const scale = Math.max(0.1, Math.min(1, (width - 20) / device.width));
  const previewLinks = links.map((link) =>
    link.href === (slug === "home" ? base : `${base}/${slug}`)
      ? { ...link, title: page.title }
      : link,
  );
  if (!Page) return null;
  return (
    <>
      <button
        type="button"
        className="button-light"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        Responsive preview
      </button>
      <dialog
        ref={dialog}
        onClose={() => {
          setOpen(false);
          setMount(undefined);
        }}
        aria-labelledby={titleId}
        className="m-auto max-h-[94dvh] w-[min(96vw,76rem)] max-w-none rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-black/50"
      >
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div>
            <h2 className="font-semibold" id={titleId}>
              Responsive preview
            </h2>
            <p className="text-xs text-muted">
              Shows your current edits without publishing.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {devices.map((item) => (
              <button
                type="button"
                key={item.name}
                className={
                  item.name === device.name ? "button" : "button-light"
                }
                aria-pressed={item.name === device.name}
                onClick={() => setDevice(item)}
              >
                {item.name}
              </button>
            ))}
            <button
              type="button"
              className="button-light"
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
          </div>
        </header>
        <div ref={scroller} className="overflow-auto bg-[#dfe5dc] p-2.5">
          {open && (
            <div
              style={{
                width: device.width * scale,
                height: Math.min(640, 680 * scale),
              }}
              className="mx-auto overflow-hidden rounded-xl bg-white"
            >
              <iframe
                title={`${device.name} preview`}
                srcDoc="<!doctype html><html lang='en'><head><meta name='viewport' content='width=device-width, initial-scale=1'></head><body></body></html>"
                style={{
                  width: device.width,
                  height: Math.min(680, 640 / scale),
                  transform: `scale(${scale})`,
                }}
                className="origin-top-left border-0"
                onLoad={(event) => loadFrame(event.currentTarget)}
              />
              {mount &&
                createPortal(
                  <TenantFrame
                    Page={Page}
                    page={page}
                    settings={settings}
                    links={previewLinks}
                    base={base}
                    preview
                  />,
                  mount,
                )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
