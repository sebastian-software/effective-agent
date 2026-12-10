import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-web",
  name: "Effective Web",
  discipline: "Web",
  lead: "Make the whole browser experience work.",
  intro: "A good interface needs more than a polished first screen. Effective Web connects visual design, implementation, accessibility, performance, and verification, so the result holds up when someone uses a keyboard, opens it on a phone, or encounters an error.",
  references: 152,
  coverage: [
    {
      title: "Design and redesign",
      body: "Design direction, critique, living style guides, DESIGN.md contracts, hierarchy, responsive layout, typography, color, and modernization that preserves existing brand and behavior.",
    },
    {
      title: "Components and flows",
      body: "Navigation, forms, tables, dialogs, authentication, and clear loading, empty, error, and recovery states.",
    },
    {
      title: "Accessibility and localization",
      body: "Semantic HTML, keyboard and focus behavior, screen readers, reduced motion, internationalization, RTL, and text expansion.",
    },
    {
      title: "React and CSS",
      body: "Rendering boundaries, component APIs, maintainable CSS architecture, browser support, and frontend test strategy.",
    },
    {
      id: "seo-search",
      title: "Discovery, speed, and output",
      body: <>{"Technical SEO, structured data, crawler/CDN diagnosis, release indexability checks, AI search measurement, Core Web Vitals, resource loading, SVG, motion, and HTML/CSS print. "}<a href="../effective-marketing/index.html#seo-geo">Effective Marketing handles search opportunities and content strategy.</a></>,
    },
    {
      title: "References and compliance",
      body: "Turn supplied references into a specification, check originality and asset provenance, and scope jurisdiction-aware web disclosures and consent.",
    },
  ],
  workflow: [
    { title: "Read the experience", body: "Identify the user task, the existing design language, and the behavior that must survive a change." },
    { title: "Work across boundaries", body: "Choose the relevant guidance and implement the experience, including its responsive and interaction states." },
    { title: "Verify in the browser", body: "Check the affected layouts, keyboard paths, accessibility, loading cost, and project quality gates." },
  ],
  result: "A browser experience that fits the product and has been checked in the states that matter.",
  prompts: [
    "Audit this dashboard across hierarchy, accessibility, responsive behavior, and loading cost, then fix the highest-impact problems.",
    "Build this multi-step form in React with clear validation, resilient loading and error states, and a component API we can maintain.",
    "Turn this HTML report into reliable paged-media output with print typography and locale-aware page rules.",
  ],
  scope: (
    <>
      <p>Use this skill when the deliverable changes, reviews, or verifies a browser experience: a marketing site, content page, web app, dashboard, component, or printable HTML document. General web research alone does not trigger it. Product discovery, backend architecture, and editorial writing belong to the related disciplines. Compliance guidance helps scope the work; it does not replace jurisdiction-specific legal advice.</p>
    </>
  ),
  related: [
    { slug: "effective-product", name: "Effective Product", body: "Establish the product outcome, experience direction, and quality bar." },
    { slug: "effective-engineering", name: "Effective Engineering", body: "Design backend systems, data models, and non-frontend TypeScript or Rust." },
    { slug: "effective-marketing", name: "Effective Marketing", body: "Set the message, write commercial copy, and decide which conversion experiment to run." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveWeb() {
  return <SkillPage skill={skill} />
}
