// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://ppereira.dev",
  trailingSlash: "ignore",
  // keep old links (from the previous React version) working
  redirects: {
    "/aboutme": "/about",
  },
  integrations: [
    sitemap({
      // redirect pages are noindex: keep them out of the sitemap
      filter: (page) => !page.includes("/aboutme"),
    }),
  ],
});
