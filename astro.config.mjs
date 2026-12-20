import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const site = (process.env.SITE_URL || "https://sailcay.pages.dev").replace(
  /\/+$/,
  "",
);

export default defineConfig({
  site,
  output: "static",
  server: {
    port: 8100,
    host: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
