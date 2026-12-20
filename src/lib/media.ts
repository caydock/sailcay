/**
 * Static image/media URL helper for the frontend-only demo.
 * All demo images live under public/images; no R2 bucket is used.
 */
import { publicConfig } from "@config/public";

export function buildMediaUrl(key: string): string {
  const raw = (key ?? "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw) || raw.startsWith("//")) return raw;
  if (raw.startsWith("/")) return raw;
  const base = publicConfig.media.publicBaseUrl;
  if (base) return `${base}/${raw.replace(/^\//, "")}`;
  return `/${raw.replace(/^\//, "")}`;
}
