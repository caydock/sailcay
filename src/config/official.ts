/**
 * Links from this open-source frontend template to SailCay.
 * All outbound links are UTM-tagged so the official site can attribute traffic.
 */
const OFFICIAL_BASE = (
  import.meta.env.PUBLIC_OFFICIAL_URL || "https://sail.caydock.com"
).replace(/\/+$/, "");

const UTM = "utm_source=sailcay_site&utm_medium=open_source&utm_campaign=leadgen";

export const OFFICIAL_SITE_URL = OFFICIAL_BASE;
export const OFFICIAL_SITE_URL_WITH_UTM = `${OFFICIAL_BASE}/?${UTM}`;
export const OFFICIAL_CONTACT_URL = `${OFFICIAL_BASE}/contact?${UTM}`;
export const OFFICIAL_DEMO_URL = "https://demo.sail.caydock.com/";
export const OFFICIAL_DEMO_URL_WITH_UTM =
  `${OFFICIAL_DEMO_URL}?style=industrial&utm_source=sailcay_site&utm_medium=open_source&utm_campaign=pro_demo`;
export const OFFICIAL_REPO_URL = "https://github.com/caydock/sailcay";
