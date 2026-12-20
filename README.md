# SailCay B2B Open

**Open-source, frontend-only B2B manufacturer website demo** built with Astro and Tailwind CSS. Fork it, replace the demo content, and deploy a fast static catalog + RFQ landing site anywhere.

> This repository is the **frontend-only open-source edition**. It has no admin panel, database, API or email backend.
> Looking for the complete SailCay B2B template with Admin, D1/R2 persistence, RFQ inbox, MCP and Cloudflare Email?
> **[Visit the SailCay official site →](https://store-cay.pages.dev/?utm_source=sailcay_b2b_open&utm_medium=readme&utm_campaign=leadgen)** · [Live full demo](https://demo.caydock.com) · [Contact SailCay](https://store-cay.pages.dev/contact?utm_source=sailcay_b2b_open&utm_medium=readme&utm_campaign=leadgen)

## What is included

- Industrial-editorial responsive design (Astro components + global design tokens)
- Home page: hero, product previews, factory photos, categories, buyer feedback (sample data), blog
- B2B catalog: all products, product detail pages, categories and collections
- Client-side RFQ inquiry list (`localStorage`) and demo contact/inquiry forms with lead-gen handoff
- Blog, FAQ, company content pages (`/page/about`, `/page/oem-odm`, `/page/quality`), privacy & terms
- SEO: canonical URLs, Open Graph, JSON-LD (Organization / Product / Breadcrumb), sitemap, robots.txt
- 100% static output — no server runtime or database required

## What is NOT included

- Admin panel / CMS, authentication, D1/R2 database, file uploads, MCP server
- Server-side inquiry storage, buyer auto-reply or sales notification emails
- Payment or checkout (demo forms show a frontend-only message)

Inquiries submitted in this demo are **not sent or stored**. The form success screen links to SailCay so visitors can contact us for the full template.

## Quick start

```bash
npm install
npm run dev       # http://localhost:8100
npm run build     # static output in dist/
npm run preview
```

Optional environment variables: see [.env.example](./.env.example).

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

## Deploy

This project builds to a static folder (`dist/`). Deploy it to Cloudflare Pages, GitHub Pages, Netlify, Vercel or any static host.

```bash
npm run build
npx wrangler pages deploy dist --project-name=sailcay-b2b-open
```

Set `SITE_URL` to your deployed origin at build time if it differs from `https://sailcay-b2b-open.pages.dev`.

## Credit & license

Code released under the [MIT License](./LICENSE). Demo photos are from Pexels (see [CREDITS.md](./CREDITS.md)); SailCay names, logos and brand assets remain the property of SailCay.

This project is an independent frontend demo. For the full backend-enabled template, visit [SailCay](https://store-cay.pages.dev/?utm_source=sailcay_b2b_open&utm_medium=readme&utm_campaign=leadgen).
