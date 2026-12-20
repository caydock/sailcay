/**
 * Static /sitemap.xml for the frontend-only demo.
 * Lists every prerendered route: static pages, products, categories,
 * collections, blog posts and content pages.
 */
import type { APIRoute } from "astro";
import {
  listProducts,
  listCategoriesForStorefront,
  listCollectionsForStorefront,
  listPublishedPosts,
  listContentPages,
} from "@lib/demo-store";

export const prerender = true;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin.replace(/\/$/, "");
  const paths = [
    "/",
    "/store/",
    "/store/categories/",
    "/store/collections/",
    "/inquiry/",
    "/blog/",
    "/faq/",
    "/contact/",
    "/privacy/",
    "/terms/",
    ...listProducts().map((p) => `/store/${p.slug || p.id}/`),
    ...listCategoriesForStorefront().map((c) => `/store/categories/${c.slug}/`),
    ...listCollectionsForStorefront().map((c) => `/store/collections/${c.slug}/`),
    ...listPublishedPosts({ limit: 1000 }).map((p) => `/blog/${p.slug}/`),
    ...listContentPages().map((p) => `/page/${p.slug}/`),
  ];
  const urls = [...new Set(paths)]
    .map((path) => `  <url><loc>${escapeXml(`${origin}${path}`)}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
