/**
 * Links from this open-source frontend demo back to SailCay.
 * All outbound links are UTM-tagged so the official site can attribute demo traffic.
 */
const OFFICIAL_BASE = (
  import.meta.env.PUBLIC_OFFICIAL_URL || "https://store-cay.pages.dev"
).replace(/\/+$/, "");

const UTM = "utm_source=sailcay_b2b_open&utm_medium=demo&utm_campaign=leadgen";

export const OFFICIAL_SITE_URL = OFFICIAL_BASE;
export const OFFICIAL_SITE_URL_WITH_UTM = `${OFFICIAL_BASE}/?${UTM}`;
export const OFFICIAL_CONTACT_URL = `${OFFICIAL_BASE}/contact?${UTM}`;
export const OFFICIAL_DEMO_URL = "https://demo.caydock.com";
export const OFFICIAL_REPO_URL = "https://github.com/caydock/sailcay-b2b-open";
