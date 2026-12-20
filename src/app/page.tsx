import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Layers,
  MonitorSmartphone,
} from "lucide-react";
import { Brand } from "@/components/shell";
import { Showcase, SiteLogin } from "@/components/showcase";
import { templates } from "@/lib/catalog";
import { humanize } from "@/lib/model";

const photos: Record<string, string> = {
  alpine: "ridge",
  classic: "drive",
  craft: "house",
  studio: "studio",
};
const features = [
  {
    icon: Layers,
    title: "Build section by section",
    body: "Start fresh or pick a layout. Drag in a cover, a photo or a call to action, then put them in any order.",
  },
  {
    icon: MonitorSmartphone,
    title: "See each screen as you edit",
    body: "Check how a headline wraps on a phone and how an image fills a desktop, all from the same canvas.",
  },
  {
    icon: Globe,
    title: "Choose when to go live",
    body: "Save a private draft, publish it when it’s ready and connect the domain your customers know.",
  },
];
export default function Home() {
  return (
    <div className="marketing">
      <header className="market-nav">
        <Brand />
        <nav
          aria-label="Explore"
          className="hidden items-center gap-9 text-sm font-medium md:flex"
        >
          <a href="#editor">Editor</a>
          <a href="#templates">Templates</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <SiteLogin />
          <a className="button" href="/preview">
            Try the editor <ArrowUpRight size={16} />
          </a>
        </div>
      </header>
      <main>
        <div className="hero-wrap">
          <section className="market-hero">
            <h1>
              Your website, <em>your way.</em>
            </h1>
            <p>
              Design a site that feels like you. Edit every section, preview
              every screen, and publish on your own domain.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a className="button" href="/preview">
                Start designing <ArrowRight size={17} />
              </a>
              <a className="button-light" href="#templates">
                Browse templates
              </a>
            </div>
          </section>
          <Showcase />
        </div>
        <div className="mx-auto grid max-w-[1180px] gap-9 px-6 py-16 md:grid-cols-3 md:gap-14 md:py-24">
          {features.map(({ title, body, icon: Icon }) => (
            <section key={title}>
              <Icon className="mb-4 text-action" size={24} />
              <h2 className="mb-2 text-xl font-semibold tracking-tight">
                {title}
              </h2>
              <p className="leading-relaxed text-muted">{body}</p>
            </section>
          ))}
        </div>
        <section className="border-y border-line bg-paper" id="templates">
          <div className="mx-auto max-w-[1180px] px-6 py-20">
            <h2 className="market-title">Find a starting point.</h2>
            <p className="mb-9 mt-4 text-muted">
              Try any layout in the editor or{" "}
              <a
                className="text-action underline underline-offset-4"
                href="/preview?template=blank"
              >
                start from a blank page
              </a>
              .
            </p>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {templates
                .filter((t) => t.slug !== "blank")
                .map((t) => (
                  <a
                    className="template-link"
                    key={t.industry + t.slug}
                    href={`/preview?industry=${t.industry}&template=${t.slug}`}
                  >
                    <div className="overflow-hidden rounded-xl bg-zinc-200">
                      <img
                        loading="lazy"
                        alt=""
                        className="aspect-[1.9] w-full object-cover"
                        src={`/assets/${photos[t.slug] || "ridge"}.webp`}
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-tight">
                        {t.seed.label}
                      </h3>
                      <ArrowUpRight size={19} />
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {humanize(t.industry)}
                    </p>
                  </a>
                ))}
            </div>
          </div>
        </section>
        <section
          className="mx-auto grid max-w-[1180px] gap-10 px-6 py-24 md:grid-cols-[1fr_1.5fr]"
          id="faq"
        >
          <h2 className="market-title">Questions?</h2>
          <div>
            {[
              [
                "How do I get a workspace?",
                "Your site administrator sets up your workspace and sends a private link and access code. You can try the editor and export a sample page before signing in.",
              ],
              [
                "Can I start with a blank page?",
                "Yes. Choose New page in your workspace and add just the sections you want. You can also remove all the starting sections from a template.",
              ],
              [
                "What happens if I change templates?",
                "Each layout keeps its own pages and drafts. Your custom pages, posts, business details and domain follow you when you switch.",
              ],
              [
                "Can I publish a blog?",
                "Write a post under Blog, save a private draft, and publish when you’re ready. The first published post adds a blog to the site navigation.",
              ],
              [
                "How do I use my own domain?",
                "Add your domain in the workspace, verify it with the DNS record shown there, and connect the address to your hosting project.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="group border-b border-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                  {q}
                  <ChevronDown
                    className="transition-transform group-open:rotate-180"
                    size={18}
                  />
                </summary>
                <p className="pt-3 pr-7 leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-6 py-9">
          <Brand />
          <a href="/preview" className="button-light">
            Try the editor <ArrowRight size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}
