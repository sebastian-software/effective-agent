import { defineArdoConfig } from "ardo/config"

// A hand-designed marketing site: every page brings its own markup, head tags, and CSS
// (public/*.css), so Ardo adds no stylesheet, icons, or generated discovery files.
export default defineArdoConfig({
  title: "Effective Agent",
  siteUrl: "https://effective-agent.dev",
  trailingSlash: true,
  styles: false,
  icons: false,
  seo: {
    llms: false,
    sitemap: false,
    robots: false,
    jsonLd: false,
    agentSkills: false,
    agentDiscovery: false,
  },
})
