import type { ReactNode } from "ardo/react"
import type { ArdoMetaDescriptor } from "ardo/runtime"

import type { PageHandle } from "../page"

const SITE = "https://effective-agent.dev"
const ASSET_VERSION = "2026-12-08f"
const SOCIAL_IMAGE_ALT =
  "Effective Agent — Show your agent what good work looks like. An illustrated collection of field guides."

/** One skill's guide page: everything that differs between the eight pages. */
export type Skill = {
  /** Folder name, such as `effective-web`. */
  slug: string
  /** Display name, such as `Effective Web`. */
  name: string
  /** Discipline in the hero eyebrow: `Field guide · Web`. */
  discipline: string
  /** One-line promise under the title. */
  lead: string
  /** Meta description; defaults to the lead followed by the result. */
  description?: string
  /** Description in the structured data; defaults to the lead. */
  summary?: string
  /** The opening paragraph of the hero. */
  intro: ReactNode
  references: number
  /** A paragraph above the coverage list. */
  coverageIntro?: string
  coverage: { id?: string; title: string; body: ReactNode }[]
  workflow: { title: string; body: string }[]
  /** What a finished task delivers; also completes the meta description. */
  result: string
  prompts: string[]
  /** `false` leaves out the paragraph above the prompts. */
  promptsIntro?: false
  /** Eyebrow of "When to use it"; defaults to `Choose the right discipline`. */
  scopeEyebrow?: string
  /** The paragraphs of "When to use it". */
  scope: ReactNode
  related: { slug: string; name: string; body: string }[]
  /** `false` starts the link to SKILL.md without its lead-in sentence. */
  sourceIntro?: false
}

export const skillHandle: PageHandle = { bodyClass: "skill-page", bodyId: "top" }

/** Head tags of a skill page. */
export function skillMeta(skill: Skill): ArdoMetaDescriptor[] {
  const title = `${skill.name} — Effective Agent`
  const description = skill.description ?? `${skill.lead} ${skill.result}`
  const url = `${SITE}/skills/${skill.slug}/`
  return [
    { name: "color-scheme", content: "light dark" },
    {
      tagName: "meta",
      name: "theme-color",
      media: "(prefers-color-scheme: light)",
      content: "#f4f6f9",
    },
    {
      tagName: "meta",
      name: "theme-color",
      media: "(prefers-color-scheme: dark)",
      content: "#14191f",
    },
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Effective Agent" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${SITE}/assets/og-card.png` },
    { property: "og:image:alt", content: SOCIAL_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: `${SITE}/assets/og-card.png` },
    { name: "twitter:image:alt", content: SOCIAL_IMAGE_ALT },
    { tagName: "link", rel: "icon", href: "../../assets/favicon.svg", type: "image/svg+xml" },
    {
      tagName: "link",
      rel: "icon",
      href: "../../assets/brand/field-guide-reverse.svg",
      type: "image/svg+xml",
      media: "(prefers-color-scheme: dark)",
    },
    {
      tagName: "link",
      rel: "icon",
      href: "../../assets/favicon-32.png",
      type: "image/png",
      sizes: "32x32",
    },
    {
      tagName: "link",
      rel: "apple-touch-icon",
      href: "../../assets/apple-touch-icon.png",
      sizes: "180x180",
    },
    {
      tagName: "link",
      rel: "preload",
      href: "https://assets.sebastian-software.com/fonts/Elena/Elena-Medium-latin-f0e984d3e709.woff2",
      as: "font",
      type: "font/woff2",
      crossOrigin: "",
    },
    { tagName: "link", rel: "stylesheet", href: `../../styles.css?v=${ASSET_VERSION}` },
    { tagName: "link", rel: "stylesheet", href: `../../skill.css?v=${ASSET_VERSION}` },
    { tagName: "link", rel: "stylesheet", href: `../../field-guide.css?v=${ASSET_VERSION}` },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: skill.name,
        description: skill.summary ?? skill.lead,
        url,
        isPartOf: { "@type": "WebSite", name: "Effective Agent", url: `${SITE}/` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Skills", item: `${SITE}/#library` },
            { "@type": "ListItem", position: 2, name: skill.name, item: url },
          ],
        },
      },
    },
  ]
}

export function SkillPage({ skill }: { skill: Skill }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" data-header="">
        <div className="shell header-inner">
          <a className="brand" href="../../index.html#top" aria-label="Effective Agent, home">
            <picture className="brand-mark">
              <source srcSet="../../assets/brand/field-guide-reverse.svg" media="(prefers-color-scheme: dark)" />
              <img src="../../assets/brand/field-guide.svg" width="40" height="40" alt="" />
            </picture>
            <span className="brand-copy">{" "}<strong>Effective Agent</strong>{" "}</span>
            {" "}
          </a>
          <nav className="primary-nav" aria-label="Primary navigation"><a href="../../index.html#library">Guides</a>{" "}<a href="../../index.html#quality">Quality</a>{" "}<a href="https://github.com/sebastian-software/effective-agent">{"GitHub "}<span aria-hidden="true">↗</span></a></nav>
          <a className="header-action" href="#install">{"Install skill "}<span aria-hidden="true">→</span></a>
        </div>
      </header>
      <main id="main">
        <section className="skill-hero shell" aria-labelledby="skill-title">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="../../index.html#library">All skills</a><span aria-hidden="true">/</span><span aria-current="page">{skill.name}</span></nav>
          <div className="skill-hero-grid">
            <div>
              <p className="eyebrow">{`Field guide · ${skill.discipline}`}</p>
              <h1 id="skill-title">{skill.name}</h1>
              <p className="skill-lead">{skill.lead}</p>
              <p className="skill-intro">{skill.intro}</p>
              <div className="skill-facts" role="group" aria-label="Guide facts"><span>{`${skill.references} focused references`}</span>{" "}<span>Independently installable</span></div>
            </div>
            <aside className="skill-start" aria-labelledby="start-title">
              <p className="eyebrow">Your first task</p>
              <h2 id="start-title">Open the guide.<br />Get to work.</h2>
              <p>Install this skill, then ask your agent for the outcome you need.</p>
              <a className="button button-primary" href="#install">{`Install ${skill.name}`}</a>
              {" "}
              <a className="text-link" href="#examples">{"See example prompts "}<span aria-hidden="true">↓</span></a>
            </aside>
          </div>
        </section>
        <div className="skill-reading shell">
          <nav className="skill-toc" aria-label="On this page">
            <p className="eyebrow">On this page</p>
            <a href="#coverage"><span aria-hidden="true">01</span>{" What it covers"}</a>
            {" "}
            <a href="#workflow"><span aria-hidden="true">02</span>{" How it works"}</a>
            {" "}
            <a href="#examples"><span aria-hidden="true">03</span>{" Example prompts"}</a>
            {" "}
            <a href="#scope"><span aria-hidden="true">04</span>{" When to use it"}</a>
            {" "}
            <a href="#install"><span aria-hidden="true">05</span>{" Installation"}</a>
            {" "}
            <a href="#related"><span aria-hidden="true">06</span>{" Connected skills"}</a>
          </nav>
          <div className="skill-body">
            <section className="skill-section" id="coverage" aria-labelledby="coverage-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">01 /</span>{" The range"}</p>
              <h2 id="coverage-title">What it covers</h2>
              {skill.coverageIntro && <p>{skill.coverageIntro}</p>}
              <dl className="skill-coverage">
                {skill.coverage.map((item) => (
                  <div key={item.title} id={item.id}>
                    <dt>{item.title}</dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="skill-section" id="workflow" aria-labelledby="workflow-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">02 /</span>{" From request to result"}</p>
              <h2 id="workflow-title">How it works</h2>
              <ol className="skill-workflow">
                {skill.workflow.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </li>
                ))}
              </ol>
              <p className="skill-result"><strong>The result:</strong>{` ${skill.result}`}</p>
            </section>
            <section className="skill-section" id="examples" aria-labelledby="examples-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">03 /</span>{" Ask in your own words"}</p>
              <h2 id="examples-title">Try a real task.</h2>
              {skill.promptsIntro !== false && (
                <p>Give the agent the relevant files, source material, and constraints. Start with an outcome like one of these:</p>
              )}
              <ul className="skill-prompts">
                {skill.prompts.map((prompt) => (
                  <li key={prompt}>
                    <p>{prompt}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="skill-section" id="scope" aria-labelledby="scope-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">04 /</span>{` ${skill.scopeEyebrow ?? "Choose the right discipline"}`}</p>
              <h2 id="scope-title">When to use it</h2>
              {skill.scope}
              <p className="skill-source">
                {skill.sourceIntro !== false && "For the complete workflow and routing rules, "}
                <a href={`https://github.com/sebastian-software/effective-agent/blob/main/skills/${skill.slug}/SKILL.md`}>
                  {skill.sourceIntro === false ? "Read the agent instructions on GitHub " : "read the agent instructions on GitHub "}
                  <span aria-hidden="true">↗</span>
                </a>
                .
              </p>
            </section>
            <section className="skill-section" id="install" aria-labelledby="install-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">05 /</span>{" Add this discipline"}</p>
              <h2 id="install-title">{`Install ${skill.name}`}</h2>
              <p>With Node.js installed, run this command for an agent that supports Agent Skills:</p>
              <div className="code-block"><code id="skill-command">{`npx skills add sebastian-software/effective-agent --skill ${skill.slug}`}</code>{" "}<button className="copy-button" type="button" data-copy-target="skill-command" aria-label={`Copy ${skill.name} install command`}><span data-copy-label="">Copy</span></button></div>
              <p>Then describe your task in the agent. This skill works on its own; add another when the work crosses disciplines.</p>
              <p>{"For managed installations, pinned selections, and multiple agent targets, see "}<a href="../../index.html#install">all installation options</a>{" or the "}<a href="https://github.com/sebastian-software/effective-agent/blob/main/docs/dalo.md">DALO setup guide</a>.</p>
            </section>
            <section className="skill-section" id="related" aria-labelledby="related-title">
              <p className="eyebrow"><span className="chapter-number" aria-hidden="true">06 /</span>{" Connect the work"}</p>
              <h2 id="related-title">Useful alongside</h2>
              <ul className="skill-related">
                {skill.related.map((item) => (
                  <li key={item.slug}>
                    <a href={`../${item.slug}/index.html`}>{`${item.name} `}<span aria-hidden="true">→</span></a>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
              <a className="text-link" href="../../index.html#library">{"Browse all skills "}<span aria-hidden="true">→</span></a>
            </section>
          </div>
        </div>
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-product">
            <a className="brand footer-brand" href="../../index.html#top" aria-label="Effective Agent, home">{" "}<img className="brand-mark" src="../../assets/brand/field-guide-reverse.svg" width="40" height="40" alt="" loading="lazy" />{" "}<span className="brand-copy"><strong>Effective Agent</strong></span>{" "}</a>
            <p>Practical field guides for coding agents, from the product decision to the launch.</p>
          </div>
          <nav className="footer-column" aria-label="Effective Agent">
            <p className="footer-heading">The set</p>
            <a href="../../index.html#library">Guides</a>
            {" "}
            <a href="../../index.html#quality">Quality</a>
            {" "}
            <a href="../../index.html#install">Install</a>
            {" "}
            <a href="https://github.com/sebastian-software/effective-agent">GitHub</a>
          </nav>
          <nav className="footer-column" aria-label="Company">
            <p className="footer-heading">Company</p>
            <a href="https://sebastian-software.com/">Sebastian Software</a>
            {" "}
            <a href="https://sebastian-consulting.com/">Sebastian Consulting</a>
            {" "}
            <a href="https://oss.sebastian-software.com/">Open source</a>
            {" "}
            <a href="https://www.linkedin.com/company/sebastian-software/" rel="me">LinkedIn</a>
          </nav>
          <div className="footer-column">
            <p className="footer-heading">Sebastian Software GmbH</p>
            <address>Dalheimer Straße 12<br />{" 55128 Mainz, Germany"}<br />{" "}<a href="mailto:info@sebastian-software.de">info@sebastian-software.de</a></address>
          </div>
        </div>
        <div className="shell footer-baseline">
          <p className="copyright">{"© "}<span data-year="" suppressHydrationWarning>2026</span>{" Sebastian Software GmbH"}</p>
          <nav className="footer-legal" aria-label="Legal"><a href="https://sebastian-software.com/imprint">Imprint</a>{" "}<a href="https://sebastian-software.com/privacy">Privacy</a></nav>
        </div>
      </footer>
      <div className="sr-only" role="status" aria-live="polite" data-copy-status=""></div>
    </>
  )
}
