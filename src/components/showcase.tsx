"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { sampleSite, templateFor } from "@/lib/catalog";
import { starterPage } from "@/lib/model";
import { PagePreview } from "./page-preview";
import { PageEditor } from "./page-editor";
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

export function TemplateThumbnail({
  industry,
  slug,
}: {
  industry: string;
  slug: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "400px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const template = templateFor(industry, slug);
  return (
    <div ref={ref} inert className="template-cover">
      {active && template && (
        <div className="preview-thumb">
          <PagePreview
            industry={industry}
            template={slug}
            slug="home"
            device={0}
            page={starterPage(template, "home")}
            base="/preview"
            current="/preview"
            {...sampleSite(template)}
          />
        </div>
      )}
    </div>
  );
}

const alpine = templateFor("travel", "alpine");
const initial = alpine && starterPage(alpine, "home");
export function Showcase() {
  if (!alpine || !initial) return null;
  return (
    <section
      aria-label="Try the visual editor"
      className="showcase"
      id="editor"
    >
      <PageEditor
        embedded
        demo
        id="preview"
        industry={alpine.industry}
        template={alpine.slug}
        slug="home"
        base="/"
        revision={0}
        definition={alpine.pages.home.definition}
        initial={initial}
        live={initial}
        hasDraft={false}
        publicHref="/preview"
        {...sampleSite(alpine)}
        links={[
          { title: "Trips", href: "#trips" },
          { title: "Journal", href: "#journal" },
          { title: "Contact", href: "#contact" },
        ]}
      />
    </section>
  );
}
