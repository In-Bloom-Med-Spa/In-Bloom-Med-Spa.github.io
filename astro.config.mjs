import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.inbloommedspa.com",
  // "file" format makes /about build as about.html — this keeps every old
  // WebStarts URL (/about, /about.html, /hydrafacial, ...) working.
  build: { format: "file" },
  trailingSlash: "never",
  integrations: [sitemap({ filter: (p) => !p.includes("thank-you") && !p.includes("/index") && !p.includes("home3") && !p.includes("404") && !p.endsWith("/team") && !p.endsWith("/alisha-banning") && !p.endsWith("/jess-waldrop") && !p.includes("prx_derm_perfexion") && !p.includes("provider-page-form") })],
});
