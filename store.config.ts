/**
 * SailCay B2B Open — demo site configuration.
 *
 * This open-source edition is frontend-only. Brand, contact and media settings
 * live here; the full SailCay B2B template adds D1/R2, admin, RFQ persistence
 * and Cloudflare Email notifications.
 */
const storeConfig = {
  site: {
    /** Override with SITE_URL at build time when deploying to your own domain. */
    url: "https://sailcay-b2b-open.pages.dev",
    defaultLocale: "en",
  },
  brand: {
    name: "SailCay B2B",
    tagline:
      "Reliable OEM/ODM manufacturing partner for global buyers — factory-direct pricing, strict quality control and on-time delivery.",
    contactEmail: "sail@caydock.com",
    supportHours: "Mon–Sat, 9:00–18:00 (GMT+8)",
    phone: "",
    whatsapp: "",
    address: "",
    social: {
      instagram: "",
      facebook: "",
      tiktok: "",
      twitter: "",
    },
  },
  media: {
    publicBaseUrl: "",
  },
  features: {
    blog: true,
  },
} as const;

export default storeConfig;
