# reconms.com

Marketing site for Recon Managed Services, built from the Figma Make design
(`growl-spree-81499865.figma.site`).

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · React Router 7

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
```

To work on the contact form locally, also run the Worker (it serves `/api/contact`,
and the Vite dev server proxies to it):

```bash
cp .dev.vars.example .dev.vars   # Turnstile test secret + EMAIL_DRY_RUN=true
npm run build && npx wrangler dev   # http://127.0.0.1:8787
```

With `EMAIL_DRY_RUN=true`, submissions are logged in the `wrangler dev` output
instead of being emailed.

## Build

```bash
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally
```

`npm run build` type-checks, bundles the client, then prerenders every route to
static HTML (`dist/index.html`, `dist/services/index.html`, … plus `dist/404.html`
and `dist/sitemap.xml`). Each page ships with its own `<title>`, description,
canonical URL and Open Graph tags, and React hydrates it in the browser.

## Deploy (Cloudflare Workers)

The site is deployed as a static-assets-only Cloudflare Worker, configured in
`wrangler.jsonc`. In the Cloudflare dashboard (Workers & Pages → the
`reconms-com` project → Settings → Build):

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to the production branch rebuilds and deploys automatically. To deploy
from your own machine instead: `npx wrangler login`, then `npm run deploy`.

`wrangler.jsonc` sets two things:

- `html_handling: force-trailing-slash`: pages are served at `/about/` (the canonical URL,
  same as the old WordPress site); `/about` redirects there.
- `not_found_handling: 404-page`: unknown URLs get `404.html` with a 404 status.

Redirects from old WordPress URLs live in `public/_redirects`.

## Contact form

The Contact page form posts to `/api/contact` (`worker/contact.ts`), which:

1. rejects bots via a hidden honeypot field and a Cloudflare Turnstile check;
2. validates the fields;
3. emails the message to `CONTACT_TO` (hello@reconms.com) through Resend, with the
   visitor's address as Reply-To.

One-time setup in Cloudflare and Resend:

1. **Cloudflare → Turnstile → Add widget.** Hostnames: `reconms.com`, `www.reconms.com`, and the
   `*.workers.dev` preview host. Mode: Managed.
2. **Resend → API Keys:** create a key with sending access for `reconms.com`.
3. **Worker → Settings → Variables and Secrets** (all three go here; no build variables needed):

| Name | Type | Value |
| --- | --- | --- |
| `TURNSTILE_SITE_KEY` | Text | the widget's **site key** (public) |
| `TURNSTILE_SECRET_KEY` | Secret | the widget's **secret key** |
| `RESEND_API_KEY` | Secret | the Resend API key |

The form reads the site key at runtime from `/api/contact/config` (`VITE_TURNSTILE_SITE_KEY` is
accepted under either name, and as a build variable, too). Until everything is set, the form
still shows but says online messages are unavailable, with email/phone instead, and the browser
console lists which settings are missing. Sender and recipient addresses are `CONTACT_FROM` /
`CONTACT_TO` in `wrangler.jsonc`.

## Downloads (installers)

Large files such as installers are served from the Cloudflare R2 bucket **reconms-downloads**
(bound as `DOWNLOADS` in `wrangler.jsonc`), not from git: static site files are limited to 25 MiB
each, and binaries would bloat the repository's history.

- A file named `connect.msi` in the bucket is downloadable at `https://reconms.com/downloads/connect.msi`.
- To add or replace a file: Cloudflare dashboard → R2 Object Storage → reconms-downloads → Upload.
  Uploading a file with the same name replaces it and keeps the link. Changes reach visitors within an hour.
- File names may use letters, numbers, `.`, `-` and `_` (no folders). Downloads are kept out of search
  results (`X-Robots-Tag: noindex`) and support resuming. Code is in `worker/downloads.ts`.
- The bucket must exist before deploying: the Worker build fails if `reconms-downloads` is missing.

## Blog posts

Posts are Markdown files in `content/blog/` (one file per post; the file name is the URL, so
`content/blog/my-post.md` is published at `/my-post/`). Images go in `public/assets/blog/`.
See `content/blog/README.md` for the file format. The Blog menu item, `/blog/` page, home page
"From the blog" section and RSS feed (`/blog/feed.xml`). The blog page has category filters and search
(shareable as `/blog/?category=security&q=backup`), and each post with 3+ `##` sections gets an
automatic table of contents built from them appear automatically once at least one
published post exists. Posts marked `draft: true` are left out of the production build entirely.

### Publishing with Pages CMS (recommended)

[Pages CMS](https://pagescms.org) is a free web editor that saves straight to this GitHub repo;
it's configured by `.pages.yml`.

1. Go to <https://app.pagescms.org> and sign in with GitHub.
2. Install the Pages CMS GitHub app when prompted and give it access to this repository.
3. Open the repository and choose the branch that Cloudflare deploys.
4. Under **Blog posts**, click **Add an entry**, fill in the title, date, summary, category and
   featured image, write the post, and save. Saving commits the post; Cloudflare rebuilds and
   it's live in about a minute.

To add a category option, edit the `values` list for `category` in `.pages.yml`.

### Scheduling posts

Give a post a future publish date and it stays off the live site (pages, blog list, sitemap, RSS
and the site's JavaScript) until that date, then publishes automatically. How it works:

- Each build leaves out posts dated after today (Central time) and lists their dates in
  `dist/scheduled-posts.json` (not publicly reachable).
- The Worker has a daily cron trigger (`triggers.crons` in `wrangler.jsonc`, 12:07 UTC = 6:07 AM
  CST / 7:07 AM CDT). If a scheduled date has arrived, it calls a Workers Builds **deploy hook**,
  and the new build (about two minutes) includes the post. See `worker/schedule.ts`.

One-time setup in the Cloudflare dashboard:

1. **Workers & Pages → reconms-com → Settings → Builds → Deploy Hooks:** create a hook for the
   production branch and copy its URL.
2. **Settings → Variables and Secrets → Add** (the Worker's runtime section, *not* the
   "Variables and secrets" box under **Builds**, which only exists during builds): type
   **Secret**, name `DEPLOY_HOOK_URL`, value the hook URL. Treat the URL like a password: anyone
   who has it can trigger builds.

The cron's runs and messages ("Scheduled posts: …") appear under the Worker's **Logs**; each
morning's message says whether the deploy hook secret is set. If the
secret is missing, a due post won't publish until the next push (any edit) rebuilds the site.

### Publishing without Pages CMS

Create or edit a file in `content/blog/` directly on GitHub (Add file → Create new file) using the
template in `content/blog/README.md`, upload images to `public/assets/blog/`, and commit.

## SEO

- **Metadata:** titles, descriptions and canonical paths for every page are in `src/seo.ts`.
  `scripts/prerender.mjs` writes them into each page's `<head>`, together with Open Graph and
  Twitter tags, the social image (`public/assets/og-image.png`, 1200×630) and schema.org
  structured data (`ProfessionalService` + `WebSite`, built from `src/content.ts`).
- **URLs end in `/`** (`/about/`, `/contact/`, …) to match the URLs Google indexed on the old
  WordPress site. The build adds 301s from the slash-less form; internal links must use the
  trailing slash.
- **Service pages** reuse the old WordPress URLs (/managed/, /comanaged/, /ai/) so their
  rankings carry over, and each emits `Service` + `BreadcrumbList` structured data.
- **New page checklist:** add it to `src/App.tsx` and `src/seo.ts` (it is then prerendered and
  listed in `sitemap.xml` automatically).
- **Redirects** for retired URLs go in `public/_redirects`.
- **Fonts** are self-hosted (`src/index.css`) and preloaded; no third-party requests on page load.

### Cloudflare settings that affect SEO

These live in the Cloudflare dashboard, not in this repo:

- **www → root redirect:** DNS needs a proxied `www` record (e.g. `CNAME www → reconms.com`,
  orange cloud), plus Rules → Redirect Rules → "Redirect from WWW to root" (301).
- **SSL/TLS → Edge Certificates → Always Use HTTPS:** on, so `http://` 301s to `https://`.
- **Caching → Configuration → Crawler Hints:** on (pings Bing and others via IndexNow when
  pages change).
- **Leave off:** Rocket Loader and Scrape Shield → Email Address Obfuscation. Both rewrite the
  prerendered HTML, which breaks React hydration (and Rocket Loader delays the page).
- **robots.txt:** served from `public/robots.txt`. If AI Crawl Control → "Manage robots.txt" is
  ever enabled, Cloudflare prepends its own rules; check `https://reconms.com/robots.txt` after.
- `*.workers.dev` / preview hostnames get a `Disallow: /` robots.txt from the Worker, so only
  reconms.com is indexed.

## Where things live

| What | File |
| --- | --- |
| Phone, email, address, portal/careers links, nav, service/product cards, FAQs | `src/content.ts` |
| Industry pages (/industries/…) | content in `src/industryPages.ts`, list in `src/content.ts` (`industries`) |
| Dedicated service pages (/managed/, /comanaged/, /cybersecurity/, /ai/) | content in `src/servicePages.ts`, layout in `src/pages/ServiceDetailPage.tsx` |
| Page titles and meta descriptions | `src/seo.ts` |
| Pages | `src/pages/*.tsx` |
| Header / footer | `src/components/SiteLayout.tsx` |
| Shared sections (cards, hero, CTA, FAQ) | `src/components/Sections.tsx` |
| Styles and design tokens | `src/index.css` |
| Logo and social share image | `public/assets/` |
| Favicons (`favicon.svg/.ico`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`) | `public/`, generated from the `{r}` mark in `public/assets/recon-social-icon.png` |
| Redirects from old URLs | `public/_redirects` |
| Cloudflare hosting settings | `wrangler.jsonc` |
| Blog posts (content / pages / build plugin) | `content/blog/` / `src/pages/BlogIndexPage.tsx`, `src/pages/PostPage.tsx` / `vite-plugin-blog.ts` |
| Contact form (front end / server) | `src/components/ContactForm.tsx` / `worker/` |
| Business structured data (JSON-LD) | `structuredData()` in `src/seo.ts` |
| Terms of Use / Privacy Policy text | `src/legal/*.html` (plain HTML; edit the dates paragraph at the top when updating) |
| Routes | `src/App.tsx` (add new pages to `src/seo.ts` too so they get prerendered) |
