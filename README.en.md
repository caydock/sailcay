<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logos/logo-dark.svg">
    <img src="public/logos/logo-light.svg" alt="SailCay" width="360">
  </picture>
</p>

# SailCay Open Source

**English | [中文](./README.md)**

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/caydock/sailcay)

**Open-source, lightweight frontend-only B2B website template** built with Astro and Tailwind CSS. Fork it, replace the demo content, and deploy a fast static catalog + RFQ landing site anywhere.

> **Scope notice**  
> This repository is the **lightweight frontend base template** only. It provides the base template styles and static storefront pages. It does **not** include inquiry persistence, email notifications, admin panel, MCP, authentication, database, file uploads or other backend capabilities.  
> Try the full **SailCay Pro** demo (frontend + admin + RFQ inbox + email + MCP): **[https://demo.sail.caydock.com/?style=industrial](https://demo.sail.caydock.com/?style=industrial)**  
> Official site: [https://sail.caydock.com](https://sail.caydock.com) · Contact: [sail@caydock.com](mailto:sail@caydock.com)

## Template screenshots

![SailCay open-source template homepage](docs/screenshots/home.webp)

| Product catalog | Product detail |
| --- | --- |
| ![Product catalog](docs/screenshots/catalog.webp) | ![Product detail](docs/screenshots/product.webp) |

![RFQ inquiry list](docs/screenshots/inquiry.webp)

> Screenshots show the SailCay B2B template pages with sample data; this open-source repository ships the same base storefront style. Admin, inquiry persistence, email and MCP are available in SailCay Pro only.

## What is included

- Industrial-editorial responsive base template (Astro components + design tokens)
- Home page: hero, product previews, factory photos, categories, buyer feedback (sample data), blog
- B2B catalog: all products, product detail pages, categories and collections
- Client-side RFQ inquiry list (`localStorage`) and static contact/inquiry demo forms
- Blog, FAQ, company content pages (`/page/about`, `/page/oem-odm`, `/page/quality`), privacy & terms
- SEO: canonical URLs, Open Graph, JSON-LD (Organization / Product / Breadcrumb), sitemap, robots.txt
- 100% static output — no server runtime or database required

## What is NOT included

- Admin panel / CMS, authentication, D1/R2 database, file uploads, MCP server
- Server-side inquiry storage, buyer auto-reply or sales notification emails
- Payment or checkout
- Multi-style theme switching (the Pro demo shows style switching via `?style=`; this repository ships the base style only)

Inquiries submitted in this template are **not sent or stored**. Form success screens point visitors to the SailCay Pro demo and official site.

## Quick start

```bash
npm install
npm run dev       # http://localhost:8100
npm run build     # static output in dist/
npm run preview
```

Optional environment variables: see [.env.example](./.env.example).

## Deploy to Cloudflare

This repository is ready for the Cloudflare **Deploy to Cloudflare** button:

1. Click the button above
2. Authorize GitHub and Cloudflare
3. Cloudflare clones the repo to your account and provisions a Worker with static assets
4. Build command: `npm run build`
5. Deploy command: `npx wrangler deploy`

No D1, R2, KV or secrets are required. You can also deploy manually:

```bash
npm run build
npx wrangler deploy
```

Set `SITE_URL` at build time if your deployed origin differs from `https://sailcay.pages.dev`.

## Deploy with an AI prompt (no docs reading needed)

Copy this prompt into Claude Code / Codex / Cursor / OpenCode, or let the AI assistant run it:

```text
You are the SailCay installation assistant. Deploy this template for me directly.

First check my Cloudflare account:
1. Run `npx wrangler whoami`.
2. If I am not logged in, ask me whether I already have a Cloudflare account.
   - If NO: ask me to create a free account at https://dash.cloudflare.com/sign-up (email verification only, no credit card). Wait until I confirm I signed up before continuing.
   - If YES: run `npx wrangler login` and remind me to click Allow in the browser. If the browser cannot open, use `npx wrangler login --device`.
3. Run `npx wrangler whoami` again before continuing.

Then run:
  git clone https://github.com/caydock/sailcay.git
  cd sailcay
  npm install
  npm run build
  npx wrangler deploy

This is the lightweight frontend-only template: it does not include inquiry storage, email, admin, MCP or database features. Tell me the final deployed URL.
```

> Need the full backend (RFQ inbox, admin, email, MCP, multi-style themes)? Use **SailCay Pro**: https://demo.sail.caydock.com/?style=industrial

## Customize

| What | Where |
| --- | --- |
| Brand, contact email, site URL, announcement | `store.config.ts` |
| Demo products, categories, collections, FAQs, testimonials, blog, pages | `src/data/demo-content.json` |
| Lead-gen links / UTM destination | `src/config/official.ts` |
| Shared UI copy | `src/i18n/en.ts` |
| Home page sections | `src/pages/index.astro` |
| Colors, spacing & tokens | `src/styles/global.css` |
| Images / logos | `public/images/`, `public/logos/` |

All people, companies, testimonials and product claims in the demo data are **fictional sample content** — replace them before using this project for a real business.

## Credit & license

Code released under the [MIT License](./LICENSE). Demo photos are from Pexels (see [CREDITS.md](./CREDITS.md)); SailCay names, logos and brand assets remain the property of SailCay.

Full backend capabilities, extra frontend styles, licensing and deployment support: [SailCay official site](https://sail.caydock.com).
