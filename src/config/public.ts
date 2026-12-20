import storeConfig from "../../store.config";

/** Public configuration safe to import from Astro and storefront code. */
export const publicConfig = {
  site: {
    ...storeConfig.site,
    url: storeConfig.site.url.replace(/\/$/, ""),
  },
  brand: storeConfig.brand,
  media: {
    publicBaseUrl: storeConfig.media.publicBaseUrl.replace(/\/$/, ""),
  },
  features: storeConfig.features,
} as const;
