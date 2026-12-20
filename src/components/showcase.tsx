"use client";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  File,
  Globe,
  GripVertical,
  Layers,
  MousePointer2,
  RotateCcw,
  Settings2,
  X,
} from "lucide-react";
import { templateFor } from "@/lib/catalog";
import { humanize, sectionOrder, starterPage } from "@/lib/model";
import { Devices, PagePreview } from "./page-preview";
import { manage, messageFor, useHydrated } from "./client-api";

export function SiteLogin() {
  const ref = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const hydrated = useHydrated();
  return (
    <>
      <button
        type="button"
        className="px-2 py-2 text-sm font-medium hover:text-action"
        onClick={() => ref.current?.showModal()}
      >
        Sign in
      </button>
      <dialog ref={ref} className="modal" aria-label="Sign in to your site">
        <form
          method="post"
          className="space-y-5"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!hydrated || pending) return;
            setPending(true);
            setError("");
            try {
              const data = Object.fromEntries(new FormData(e.currentTarget));
              const res = await manage({ ...data, op: "owner-login" });
              if (res.url) window.location.assign(res.url);
            } catch (err) {
              setError(messageFor(err));
              setPending(false);
            }
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight">
              Sign in to your site
            </h2>
            <button
              className="tool"
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
            >
              <X size={17} />
            </button>
          </div>
          <label className="block text-sm font-medium">
            Site ID
            <input
              className="control mt-2"
              name="id"
              required
              maxLength={63}
              placeholder="Last part of your dashboard link"
              autoComplete="username"
            />
          </label>
          <label className="block text-sm font-medium">
            Access code
            <input
              className="control mt-2"
              required
              name="code"
              type="password"
              maxLength={128}
              autoComplete="current-password"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button type="submit" className="button w-full" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </dialog>
    </>
  );
}

const alpine = templateFor("travel", "alpine");
const initial = alpine && starterPage(alpine, "home");
export function Showcase() {
  const [page, setPage] = useState(initial);
  const [selected, setSelected] = useState("hero");
  const [device, setDevice] = useState(0);
  if (!page || !initial) return null;
  const fields = page.sections[selected].fields;
  return (
    <section
      aria-label="Try the visual editor"
      className="showcase"
      id="editor"
    >
      <div className="show-bar">
        <div className="flex min-w-0 items-center gap-2.5">
          <MousePointer2
            className="rounded-md bg-blue-50 p-1 text-action"
            fill="currentColor"
            size={26}
          />
          <span className="hide-small font-semibold">Wayfare</span>
          <ChevronRight className="hide-small text-muted" size={13} />
          <File size={15} className="hide-small text-muted" />
          Home
        </div>
        <Devices device={device} change={setDevice} />
        <div className="flex items-center justify-end gap-2">
          <button
            className="tool hide-small"
            type="button"
            aria-label="Reset sample"
            title="Reset sample"
            onClick={() => {
              setPage(initial);
              setSelected("hero");
              setDevice(0);
            }}
          >
            <RotateCcw size={15} />
          </button>
          <a
            className="button"
            href="/preview?sample=wayfare"
            onClick={() => {
              try {
                sessionStorage.setItem("ownable:wayfare", JSON.stringify(page));
              } catch {
                /* Always allow opening the playground. */
              }
            }}
          >
            Open editor <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="show-main">
        <div className="show-layers">
          <div className="mb-5 flex items-center gap-2 font-semibold">
            <Layers size={15} />
            Layers
          </div>
          <div className="mb-2 flex items-center gap-2 px-1 text-muted">
            <ChevronDown size={13} />
            Home
          </div>
          {sectionOrder(page).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === selected}
              onClick={() => setSelected(key)}
            >
              <GripVertical size={13} />
              {humanize(key)}
            </button>
          ))}
        </div>
        <div className="show-canvas">
          <div className="relative h-full overflow-hidden rounded-md shadow-sm">
            <PagePreview
              industry="travel"
              template="alpine"
              base="/preview"
              slug="home"
              device={device}
              page={page}
              select={setSelected}
              selected={selected}
              settings={{
                name: "Wayfare",
                logo: "",
                phone: "",
                address: "",
                email: "",
                accent: "#b8e568",
              }}
              links={[
                { title: "Trips", href: "#trips" },
                { title: "Journal", href: "#journal" },
                { title: "Contact", href: "#contact" },
              ]}
            />
          </div>
        </div>
        <div className="show-inspect">
          <div className="mb-5 flex items-center gap-2 font-semibold">
            <Settings2 size={15} />
            {humanize(selected)}
          </div>
          {["heading", "body", "button-text"]
            .filter((key) => key in fields)
            .map((key) => (
              <label key={key} className="mb-4 block font-medium">
                {humanize(key)}
                <textarea
                  className="control mt-2 resize-none"
                  maxLength={220}
                  value={fields[key]}
                  rows={key === "body" ? 5 : 2}
                  onChange={(e) =>
                    setPage({
                      ...page,
                      sections: {
                        ...page.sections,
                        [selected]: {
                          ...page.sections[selected],
                          fields: { ...fields, [key]: e.target.value },
                        },
                      },
                    })
                  }
                />
              </label>
            ))}
          <div className="mt-5 flex items-center gap-2 text-muted">
            <Globe size={14} />
            Interactive preview
          </div>
        </div>
      </div>
    </section>
  );
}
