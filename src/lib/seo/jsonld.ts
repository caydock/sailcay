/**
 * JSON-LD builders for schema.org structured data.
 */
import type { StoreSettingsPublic } from "@lib/store-settings";

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export function organizationLd(
  settings: StoreSettingsPublic,
  siteOrigin: string,
  logoUrl?: string,
): Record<string, unknown> {
  const sameAs: string[] = [];
  if (settings.instagramUrl) sameAs.push(settings.instagramUrl);
  if (settings.facebookUrl) sameAs.push(settings.facebookUrl);
  if (settings.tiktokUrl) sameAs.push(settings.tiktokUrl);
  if (settings.twitterUrl) sameAs.push(settings.twitterUrl);

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.storeName,
    url: siteOrigin,
  };
  if (settings.tagline) ld.description = settings.tagline;
  if (settings.contactEmail) ld.email = settings.contactEmail;
  if (settings.phone) ld.telephone = settings.phone;
  if (settings.address) {
    ld.address = {
      "@type": "PostalAddress",
      streetAddress: settings.address,
    };
  }
  if (logoUrl) ld.logo = logoUrl;
  if (sameAs.length > 0) ld.sameAs = sameAs;
  return ld;
}

export function websiteLd(
  settings: StoreSettingsPublic,
  siteOrigin: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.storeName,
    url: siteOrigin,
  };
}

export type ProductLdImage = {
  url: string;
  alt?: string | null;
};

export type ProductLdArgs = {
  product: {
    id: string;
    title: string;
    description?: string | null;
    slug?: string;
    updatedAt?: number;
    material?: string | null;
    originCountry?: string | null;
    type?: string | null;
    sku?: string | null;
  };
  canonicalUrl: string;
  images: ProductLdImage[];
  storeName: string;
};

/**
 * B2B product JSON-LD — intentionally has no Offer/price (quotes are
 * negotiated). Includes brand, material, origin, category and images.
 */
export function productLd(args: ProductLdArgs): Record<string, unknown> {
  const { product, canonicalUrl, images, storeName } = args;
  const description = (product.description ?? "").trim();

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    url: canonicalUrl,
  };
  if (description) ld.description = description;
  if (product.sku) ld.sku = product.sku;
  if (images.length > 0) ld.image = images.map((img) => img.url);
  if (product.material) ld.material = product.material;
  if (product.originCountry) {
    ld.countryOfOrigin = { "@type": "Country", name: product.originCountry };
  }
  if (product.type) ld.category = product.type;
  ld.brand = { "@type": "Brand", name: storeName };
  return ld;
}

export type BreadcrumbItem = {
  name: string;
  url: string;
};

export function breadcrumbLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export { safeJsonLd };
