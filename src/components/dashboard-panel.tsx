"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Files,
  Globe,
  Inbox,
  LayoutDashboard,
  PanelTop,
  Plus,
  Settings2,
  Trash2,
  X,
  Eye,
  EyeOff,
  Pencil,
} from "lucide-react";
import {
  humanize,
  starterPage,
  slugify,
  type Settings,
  type PageData,
  type Inquiry,
} from "@/lib/model";
import { templateFor } from "@/lib/catalog";
import { ImageField } from "./image-field";
import { manage, messageFor } from "./client-api";
import { SignOut } from "./auth-forms";
import { PagePreview } from "./page-preview";

type Props = {
  id: string;
  industry: string;
  base: string;
  active: string;
  revision: number;
  settings: Settings;
  domain: { host: string; token: string; verified: boolean } | null;
  templates: {
    slug: string;
    label: string;
    description: string;
    pageCount: number;
  }[];
  links: { title: string; href: string }[];
  pages: {
    slug: string;
    path: string;
    title: string;
    page: PageData;
    enabled: boolean;
    post: boolean;
    custom: boolean;
    draft: boolean;
  }[];
  inquiries: Inquiry[];
};
const sections = [
  { name: "Pages", icon: Files },
  { name: "Blog", icon: BookOpen },
  { name: "Inbox", icon: Inbox },
  { name: "Templates", icon: LayoutDashboard },
  { name: "Settings", icon: Settings2 },
  { name: "Domain", icon: Globe },
];
export function DashboardPanel(props: Props) {
  const [tab, setTab] = useState("Pages");
  useEffect(() => {
    function fromHash() {
      const current = sections.find(
        (s) => `#${s.name.toLowerCase()}` === window.location.hash,
      );
      setTab(current?.name ?? "Pages");
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const [published, setPublished] = useState(props.settings);
  const [settings, setSettings] = useState(props.settings);
  const [host, setHost] = useState("");
  const [pending, setPending] = useState("");
  const [revision, setRevision] = useState(props.revision);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const posts = tab === "Blog";
  const items = props.pages.filter((p) => posts === p.post);
  const creating = tab === "Pages" || posts;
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
        id: props.id,
        industry: props.industry,
        revision,
        ...fields,
      });
      if (response.revision !== undefined) setRevision(response.revision);
      if (op === "create-page") {
        window.location.assign(`${props.base}/edit/${fields.slug}`);
        return;
      }
      if (op === "settings") setPublished(settings);
      if (reload) {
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
    setSettings((s) => ({ ...s, [name]: value }));
  const saveSettings = (e: FormEvent) => {
    e.preventDefault();
    void update("settings", { settings }, "Business details published.");
  };
  return (
    <div className="workspace">
      <aside className="workspace-nav">
        <div className="flex min-w-0 items-center gap-3 px-2 py-1">
          {published.logo ? (
            <img
              src={published.logo}
              alt=""
              className="size-9 rounded-lg object-cover"
            />
          ) : (
            <span className="site-avatar">
              {published.name[0].toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <h1 className="truncate font-semibold tracking-tight">
              {published.name}
            </h1>
            <p className="text-xs text-muted">{humanize(props.industry)}</p>
          </div>
        </div>
        <nav aria-label="Site management">
          {sections.map(({ name, icon: Icon }) => (
            <button
              type="button"
              key={name}
              aria-pressed={tab === name}
              onClick={() => {
                window.location.hash = name.toLowerCase();
                setTab(name);
                setError("");
                setResult("");
              }}
            >
              <Icon size={17} />
              {name}
              {name === "Inbox" && props.inquiries.length > 0 && (
                <small>{props.inquiries.length}</small>
              )}
            </button>
          ))}
        </nav>
        <div className="workspace-foot">
          <Globe size={15} />
          <span className="truncate">
            {props.domain?.verified ? props.domain.host : `/${props.id}`}
          </span>
        </div>
      </aside>
      <main className="workspace-main">
        <header className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-10">
          <div className="flex items-center gap-3 text-[13px]">
            <PanelTop size={16} />
            Website
            <ChevronRight className="text-muted" size={14} />
            <span className="font-medium">{tab}</span>
          </div>
          <a
            href={`/${props.id}`}
            target="_blank"
            rel="noreferrer"
            className="button-light"
          >
            Live site <ArrowUpRight size={15} />
          </a>
        </header>
        <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-10 sm:py-10">
          <div className="mb-7 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-[30px] font-semibold tracking-[-.045em]">
              {tab}
              {creating && <span className="count">{items.length}</span>}
            </h2>
            {creating && (
              <button
                className="button"
                type="button"
                onClick={() => {
                  setTitle("");
                  setSlug(null);
                  setError("");
                  dialog.current?.showModal();
                }}
              >
                <Plus size={16} />
                {posts ? "New post" : "New page"}
              </button>
            )}
          </div>
          {error && pending !== "create-page" && (
            <p role="alert" className="notice mb-4 text-red-700">
              {error}
            </p>
          )}
          {result && <output className="notice mb-4 block">{result}</output>}
          {creating && (
            <div className="page-grid">
              {items.map((item) => {
                const edit = `${props.base}/edit/${item.slug}`;
                return (
                  <article key={item.slug} className="page-tile">
                    <div className="preview-thumb">
                      <div inert>
                        <PagePreview
                          {...props}
                          settings={published}
                          slug={item.slug}
                          custom={item.custom}
                          page={item.page}
                          current={`/${props.id}${item.path}`}
                          device={0}
                          template={props.active}
                          base={`/${props.id}`}
                        />
                      </div>
                      <a
                        href={edit}
                        aria-label={`Edit ${item.title}`}
                        className="absolute inset-0 grid place-items-center"
                      >
                        <span className="button-light">
                          <Pencil size={14} />
                          Edit page
                        </span>
                      </a>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-3.5">
                      <div className="min-w-0 flex-1">
                        <a
                          className="block truncate font-semibold tracking-tight hover:underline"
                          href={edit}
                        >
                          {item.title}
                        </a>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {item.path || "/"}
                        </p>
                      </div>
                      <span className="page-status" data-live={item.enabled}>
                        {item.draft
                          ? "Draft saved"
                          : item.enabled
                            ? "Live"
                            : "Hidden"}
                      </span>
                      {item.slug !== "home" && (
                        <button
                          type="button"
                          className="tool"
                          disabled={!!pending}
                          title={
                            item.enabled ? "Unpublish" : "Publish last version"
                          }
                          aria-label={
                            (item.enabled ? "Unpublish " : "Publish ") +
                            item.title
                          }
                          onClick={() => {
                            if (
                              !item.enabled &&
                              (!Object.keys(item.page.sections).length ||
                                item.draft)
                            ) {
                              window.location.assign(edit);
                              return;
                            }
                            if (
                              window.confirm(
                                `${(item.enabled ? "Hide " : "Publish ") + item.title} on your site?`,
                              )
                            )
                              void update(
                                "toggle",
                                {
                                  template: props.active,
                                  slug: item.slug,
                                  enabled: !item.enabled,
                                },
                                "",
                                true,
                              );
                          }}
                        >
                          {item.enabled ? (
                            <Eye size={16} />
                          ) : (
                            <EyeOff size={16} />
                          )}
                        </button>
                      )}
                      {item.custom && (
                        <button
                          type="button"
                          className="tool"
                          disabled={!!pending}
                          aria-label={`Delete ${item.title}`}
                          title="Delete"
                          onClick={() => {
                            if (
                              window.confirm(
                                `Permanently delete ${item.title} and its draft?`,
                              )
                            )
                              void update(
                                "delete-page",
                                { slug: item.slug },
                                "",
                                true,
                              );
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                      <a
                        className="tool"
                        href={edit}
                        aria-label={`Open editor for ${item.title}`}
                      >
                        <ChevronRight size={17} />
                      </a>
                    </div>
                  </article>
                );
              })}
              {!items.length && (
                <div className="panel col-span-full py-20 text-center">
                  <BookOpen size={28} className="mx-auto mb-4 text-muted" />
                  <h3 className="text-lg font-semibold">
                    Write your first post
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Publishing a post adds Blog to your site navigation.
                  </p>
                </div>
              )}
            </div>
          )}
          {tab === "Inbox" && (
            <section className="panel divide-y divide-line">
              {props.inquiries.length ? (
                <>
                  <p className="pb-4 text-sm text-muted">
                    Latest messages from your contact form
                  </p>
                  {props.inquiries.map((item) => (
                    <article
                      key={item.createdAt + item.email}
                      className="space-y-2 py-5 text-sm"
                    >
                      <time
                        className="block text-xs text-muted"
                        dateTime={item.createdAt}
                      >
                        {item.createdAt.slice(0, 16).replace("T", " ")} UTC
                      </time>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="whitespace-pre-wrap break-words">
                        {item.message}
                      </p>
                      <a
                        className="inline-block text-blue-700 underline"
                        href={`mailto:${item.email}`}
                      >
                        {item.email}
                      </a>
                    </article>
                  ))}
                </>
              ) : (
                <p className="py-14 text-center text-muted">No messages yet.</p>
              )}
            </section>
          )}
          {tab === "Templates" && (
            <>
              <p className="mb-6 max-w-xl text-sm leading-6 text-muted">
                Switching publishes the chosen layout. Each template keeps its
                own edits. Custom pages and blog posts carry over.
              </p>
              <div className="page-grid">
                {props.templates.map((t) => {
                  const template = templateFor(props.industry, t.slug);
                  if (!template) return null;
                  return (
                    <article className="page-tile" key={t.slug}>
                      <div className="preview-thumb" inert>
                        <PagePreview
                          {...props}
                          settings={published}
                          template={t.slug}
                          page={starterPage(template, "home")}
                          base={`/${props.id}`}
                          slug="home"
                          device={0}
                        />
                      </div>
                      <div className="space-y-3 p-5">
                        <h3 className="text-lg font-semibold">{t.label}</h3>
                        <p className="text-sm text-muted">{t.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <a
                            className="button-light"
                            href={`/preview?industry=${props.industry}&template=${t.slug}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Try template <ArrowUpRight size={15} />
                          </a>
                          {props.active === t.slug ? (
                            <span className="button-light">
                              <Check size={16} />
                              Active
                            </span>
                          ) : (
                            <button
                              className="button"
                              type="button"
                              disabled={!!pending}
                              onClick={() => {
                                if (
                                  window.confirm(
                                    `Publish ${t.label} as your active template?`,
                                  )
                                )
                                  void update(
                                    "switch",
                                    { template: t.slug },
                                    "",
                                    true,
                                  );
                              }}
                            >
                              Use template
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
          {tab === "Settings" && (
            <div className="max-w-2xl space-y-5">
              <form
                method="post"
                className="panel space-y-4"
                onSubmit={saveSettings}
              >
                <div>
                  <p className="eyebrow">All pages</p>
                  <h2 className="mt-1 text-xl font-semibold">
                    Business details
                  </h2>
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
                  <label className="text-sm font-medium">
                    Heading font
                    <select
                      className="control mt-1"
                      value={settings.headingFont ?? "template"}
                      onChange={(e) => field("headingFont", e.target.value)}
                    >
                      <option value="template">Template default</option>
                      <option value="sans">Inter</option>
                      <option value="serif">Georgia</option>
                      <option value="mono">Monospace</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Navigation
                    <select
                      className="control mt-1"
                      value={settings.headerTone ?? "light"}
                      onChange={(e) => field("headerTone", e.target.value)}
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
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
                <button
                  type="submit"
                  className="button"
                  disabled={Boolean(pending)}
                >
                  {pending === "settings"
                    ? "Updating…"
                    : "Update business details"}
                </button>
              </form>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted">
                  End this session on this device
                </span>
                <SignOut owner={{ id: props.id, industry: props.industry }} />
              </div>
            </div>
          )}
          {tab === "Domain" && (
            <div className="max-w-2xl">
              {" "}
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
                      Also add this domain to the hosting project and follow its
                      DNS and HTTPS instructions.
                    </p>
                    <button
                      type="button"
                      className="button-light"
                      disabled={Boolean(pending)}
                      onClick={() => {
                        if (
                          window.confirm(
                            "Disconnect this domain from the site?",
                          )
                        )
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
            </div>
          )}
        </div>
      </main>
      <dialog
        ref={dialog}
        className="modal"
        aria-label={posts ? "New post" : "New page"}
        onClose={() => setError("")}
      >
        <form
          method="post"
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            void update(
              "create-page",
              {
                title,
                slug: slug ?? slugify(title),
                template: props.active,
                kind: posts ? "post" : "page",
              },
              "",
            );
          }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">
              {posts ? "New post" : "New page"}
            </h2>
            <button
              type="button"
              className="tool"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <label className="block text-sm font-medium">
            Title
            <input
              className="control mt-2"
              required
              maxLength={80}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label className="block text-sm font-medium">
            Address{posts ? " under /blog" : ""}
            <input
              className="control mt-2"
              required
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              maxLength={63}
              value={slug ?? slugify(title)}
              onChange={(e) => setSlug(e.target.value)}
            />
          </label>
          <p className="text-sm text-muted">
            Only you can see this until you publish.
          </p>
          {error && (
            <p role="alert" className="text-red-700">
              {error}
            </p>
          )}
          <button disabled={!!pending} type="submit" className="button w-full">
            {pending ? "Creating…" : "Create and edit"}
          </button>
        </form>
      </dialog>
    </div>
  );
}
