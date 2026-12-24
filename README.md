# nexpetcare

nexpetcare is a multi-tenant, JSON-driven website builder. Client sites render as independent server-rendered Next.js websites. The visual editor renders the same page components used for the published site. **Save draft** keeps a private server copy and **Publish** updates the live page.

## Start locally

Use Node.js 22+ and Yarn Classic 1.22.22:

```sh
yarn install --frozen-lockfile
yarn dev
```

When Firebase is configured but you want the existing local file, use `yarn dev:local`. It selects the local store and localhost routing for this development process. It still uses your configured sign-in credentials and, if present, Cloudinary. Running `yarn dev` with Firebase configured uses Firestore instead. No client data is copied between the two.

Open [http://localhost:3000/root-admin/add-client](http://localhost:3000/root-admin/add-client). With no env file the development-only demo password is `nexpetcare-local`. Local demo data is saved in ignored `.nexpetcare/data.json`. It never syncs to Firestore. Pick a template, create a site, and copy the one-time displayed owner code. The owner uses that code at `/dashboard/<industry>/<slug>`.

Try the site at `/<slug>` or `http://<slug>.localhost:3000`. The dashboard, template content, and pages all run from this single dev server. Add `.env.local` only for real services. Do not commit credentials.

## Editor

- Try the [editor playground](http://localhost:3000/preview) or [start with a blank canvas](http://localhost:3000/preview?template=blank). The playground exports JSON. Only signed-in sites can save drafts and publish.
- Create a site in the root workspace, copy its one-time access code and give the owner the dashboard address privately. Owners can also sign in from the marketing page with their site ID and code. Switching accounts in the same browser ends the previous session. Root navigation and owner-code rotation stay in the root workspace.
- Choose **New page** for a blank page or **Blog → New post** to write an article. The first published article adds a blog index at `/blog` on the site's domain. Posts live under `/blog/<slug>`. Custom pages and posts stay with the site across template switches. Each template keeps its own built-in page edits.
- In **Layers**, choose a page or section. Click a field under the selected section to focus its control in the inspector. Use **Assets** to insert a section or drag one onto the canvas. Reorder sections with the drag grip or the up and down arrows. Undo and redo work within the editor session.
- Switch between desktop, tablet and phone to check wrapping. The inspector and selection badge report the section’s size in CSS pixels. Click the zoom percentage for actual size, or **Fit to canvas** to fit the preview to the available width.
- Use **Page settings** for page titles and search descriptions. The editor supports a private draft per page with a revision check to prevent overwrites. Changes remain in the current tab until you save a draft or publish. Publishing also enables the page. Hiding a page removes it from public routing and navigation. Home stays available.
- Use **Settings** for shared typography, header theme, logo, accent and contact details. Settings, template changes and visibility updates publish separately. Only the explicitly configured public email appears on the site.
- Upload or drop a Cloudinary image up to 4 MB, or paste an HTTPS URL. Uploading prepares the asset. Publishing updates the reference.
- Classic and Craft contact pages collect inquiries. Only authenticated site editors can see the latest 50 messages in **Inbox**. Messages stay in storage until removed by the operator. Set retention and abuse controls for your deployment.
- Root users can inspect or replace a page at `/dashboard/<industry>/<id>/edit/<slug>/json`. The same validation applies to HTML form and JSON updates.

## Choosing a custom design

Use a shared catalog of React components and store each client's section instances, text, images, order, colors and styles as validated JSON. A client does not need a source directory. Start with a blank layout for a unique composition. For a bespoke layout or interaction, add a reviewed React template or reusable block. Template source is bundled and available by industry, so never put private client data in a template. Use per-site data for private edits. A new design in the catalog requires a code deployment. Editing a page does not.

## Add an industry, template or page

```text
src/templates/<industry>/<template>/
  seed.ts
  home.tsx
  about.tsx
  ...other-lowercase-page-slugs.tsx
```

`seed.ts` exports `seed` with a label, description, and a page map. A page file exports one default React component accepting `RenderProps`. The generator discovers lowercase page filenames. The public gallery renders the seeded home page automatically for each design. `home.tsx` maps to the site root and e.g. `about.tsx` maps to `/about`. In development new files are picked up automatically; `yarn build` also regenerates the registry.

The editor infers fields from seed keys: `image` / `*-image` is an image input, `link` / `*-link` a link, `color` / `*-color` a color value, `body` or `description` a textarea, and other keys are text. For full control, export a `definition` from the page file: `{ sections: { hero: { label: "Hero", fields: { heading: "text", image: "image" } } } }`. Add seed data if you want example copy. New pages are hidden for existing sites until enabled. New sections on existing pages start off; existing edits are preserved. Use `sectionOrder(page)` and `visible(section)` in templates so that editor ordering and visibility are respected. Resolve layout types with `sectionKind(page, sectionId)` so copies retain their original layout.

The catalog includes **Classic** and **Studio** for auto detailing, **Craft** for outdoor living, **Alpine** for travel, and a blank layout in each industry. Sample photography sources are listed in [credits](public/assets/credits.txt). The seed content is fictional and contains no testimonials, third-party logos, or claims about real clients.

## Production configuration

Copy `.env.example` to `.env.local` for local Firebase testing or set the values on the deployment host. Create Firestore in Native mode and supply Firebase Admin credentials or Application Default Credentials; the project intentionally does not expose a Firebase client SDK. Deploy the repository’s Firestore rules only to the dedicated nexpetcare project: all client SDK access is denied. Configure Cloudinary for uploads. Use at least 16 characters for `ROOT_ADMIN_PASSWORD` and at least 32 random characters for `AUTH_COOKIE_SECRET`. Put shared login rate limiting at the edge for a multi-instance production deployment; the included limiter is process-local. Apply equivalent edge limits to contact submissions. Changing the root password invalidates root sessions.

**Firestore schema**

```text
sites/{siteSlug}
  id, industry, template, ownerEmail, ownerKey, revision, createdAt, updatedAt
  settings: { name, logo, address, phone, email, accent, headingFont?, headerTone? }
  custom: { <slug>: { kind, createdAt, page } }
  drafts: { <template-or-custom-key>: <page> }
  templates: { <template>: { pages: { <page>: {
    enabled, title, description, order?, instances?, removed?,
    sections: { <section>: { enabled, fields: { <field>: string }, styles: { <target>: string } } }
  } } } }
  domain: null | { host, token, verified }

sites/{siteSlug}/inquiries/{messageId}
  name, email, message, createdAt

domains/{hostname}
  site: <siteSlug>
```

The server owns site documents and the verified-domain lookup. Owner codes are stored as hashes, not plaintext. Firebase transactions enforce one domain owner and reject stale edits. Public reads use tagged Next.js caching; successful updates invalidate the matching site/domain. Serve production over HTTPS.

**Domains**: Set `NEXT_PUBLIC_APP_DOMAIN` to the platform hostname, with no protocol or path. Add that hostname and its wildcard to your hosting project and configure DNS/TLS for both. A custom domain also needs to be attached to the hosting project and receive a certificate. In the dashboard, add the domain and publish the displayed `_nexpetcare` TXT record to verify ownership. The app won’t claim DNS, connect accounts to your host, or provision certificates on its own.

**Storage limits**: Firestore documents have a size limit. This first schema keeps a single site and its page content in one document; only store image URLs, not image bytes. If a client outgrows that limit, move page maps into a subcollection.

## Checks

```sh
yarn test
yarn lint
yarn typecheck
yarn build
yarn smoke
yarn test:browser
```

After a production build, `yarn smoke` starts an isolated local server on port 35481 with temporary credentials, a disposable store and Firebase and Cloudinary disabled. It exercises provisioning, role checks, two-tenant isolation, public routing, drafts, publishing, custom pages, blog posts, contact submissions, templates, domains and code rotation. It does not provision DNS or upload assets.

The browser test uses installed Chrome or the executable at `CHROME_PATH`. It runs the production server in the same isolated mode and checks the editor, account switching, publishing, contact form, inbox and layouts from 320 to 1600 pixels. Run the two integration suites sequentially.
#   n e x p e t c a r e b a c k e n d  
 #   n e x p e t c a r e b a c k e n d  
 