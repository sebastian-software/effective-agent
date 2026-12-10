import { defineArdoConfig } from "ardo/config"

// A hand-designed marketing site: every page brings its own markup, head tags, and CSS
// (public/*.css), so Ardo adds no icons or generated discovery files except the sitemap,
// which dates each page by its route file's last commit. Ardo's own stylesheet still loads;
// public/styles.css ranks its `ardo` layer below the site's layers.
export default defineArdoConfig({
  title: "Effective Agent",
  siteUrl: "https://effective-agent.dev",
  trailingSlash: true,
  icons: false,
  seo: {
    llms: false,
    sitemap: true,
    robots: false,
    jsonLd: false,
    agentSkills: false,
    agentDiscovery: false,
  },
})
