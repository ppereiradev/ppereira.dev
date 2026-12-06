// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ppereira.dev",
  trailingSlash: "ignore",
  // keep old links (from the previous React version) working
  redirects: {
    "/aboutme": "/about",
  },
});
