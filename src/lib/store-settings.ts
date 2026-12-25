/**
 * Store profile for the open-source frontend-only demo.
 * No database: values come from store.config.ts defaults.
 */
import { publicConfig } from "@config/public";

export const STORE_SETTINGS_ID = "default";

export type StoreSettingsPublic = {
  storeName: string;
  tagline: string | null;
  contactEmail: string | null;
  supportHours: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  twitterUrl: string | null;
  announcementEnabled: boolean;
  announcementText: string | null;
  announcementLink: string | null;
};

export const DEFAULT_STORE_SETTINGS: StoreSettingsPublic = {
  storeName: publicConfig.brand.name,
  tagline: publicConfig.brand.tagline,
  contactEmail: publicConfig.brand.contactEmail,
  supportHours: publicConfig.brand.supportHours,
  phone: publicConfig.brand.phone,
  whatsapp: publicConfig.brand.whatsapp,
  address: publicConfig.brand.address,
  instagramUrl: publicConfig.brand.social.instagram || null,
  facebookUrl: publicConfig.brand.social.facebook || null,
  tiktokUrl: publicConfig.brand.social.tiktok || null,
  twitterUrl: publicConfig.brand.social.twitter || null,
  announcementEnabled: true,
  announcementText:
    "Open-source frontend demo — tell us what you need and we will reply within 1 business day.",
  announcementLink: null,
};

export async function getStoreSettings(): Promise<StoreSettingsPublic> {
  return { ...DEFAULT_STORE_SETTINGS };
}

export function resolveContactInbox(
  settingsEmail: string | null | undefined,
): string {
  return (
    settingsEmail?.trim() ||
    publicConfig.brand.contactEmail?.trim() ||
    "contact@sailcay.com"
  );
}

export type SocialNetwork = "instagram" | "facebook" | "tiktok" | "twitter";

export type SocialLink = {
  key: SocialNetwork;
  label: string;
  href: string;
};

export function socialLinksFromSettings(
  settings: StoreSettingsPublic,
): SocialLink[] {
  const links: SocialLink[] = [];
  if (settings.instagramUrl)
    links.push({ key: "instagram", label: "Instagram", href: settings.instagramUrl });
  if (settings.facebookUrl)
    links.push({ key: "facebook", label: "Facebook", href: settings.facebookUrl });
  if (settings.tiktokUrl)
    links.push({ key: "tiktok", label: "TikTok", href: settings.tiktokUrl });
  if (settings.twitterUrl)
    links.push({ key: "twitter", label: "X", href: settings.twitterUrl });
  return links;
}
