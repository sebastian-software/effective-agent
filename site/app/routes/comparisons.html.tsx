import type { ArdoMetaFunction } from "ardo/runtime"

import type { PageHandle } from "../page"

export const handle: PageHandle = {}

export const meta: ArdoMetaFunction = () => [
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
  {
    name: "description",
    content: "An evidence-led comparison of influential agent skill collections, focused tools, their convictions, and how they fit with Effective Agent.",
  },
  { property: "og:type", content: "website" },
  { property: "og:title", content: "Skill Landscape — Effective Agent" },
  {
    property: "og:description",
    content: "What influential agent skills do well, what they believe, where they overlap, and when installing them together makes sense.",
  },
  { property: "og:url", content: "https://effective-agent.dev/comparisons.html" },
  { property: "og:site_name", content: "Effective Agent" },
  { property: "og:image", content: "https://effective-agent.dev/assets/og-card.png" },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  {
    property: "og:image:alt",
    content: "Effective Agent — Show your agent what good work looks like. An illustrated collection of field guides.",
  },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: "Skill Landscape — Effective Agent" },
  {
    name: "twitter:description",
    content: "What influential agent skills do well, what they believe, where they overlap, and when installing them together makes sense.",
  },
  { name: "twitter:image", content: "https://effective-agent.dev/assets/og-card.png" },
  {
    name: "twitter:image:alt",
    content: "Effective Agent — Show your agent what good work looks like. An illustrated collection of field guides.",
  },
  { tagName: "link", rel: "canonical", href: "https://effective-agent.dev/comparisons.html" },
  { tagName: "link", rel: "icon", href: "/assets/favicon.svg", type: "image/svg+xml" },
  {
    tagName: "link",
    rel: "icon",
    href: "/assets/brand/field-guide-reverse.svg",
    type: "image/svg+xml",
    media: "(prefers-color-scheme: dark)",
  },
  {
    tagName: "link",
    rel: "icon",
    href: "/assets/favicon-32.png",
    type: "image/png",
    sizes: "32x32",
  },
  { tagName: "link", rel: "icon", href: "/favicon.ico", sizes: "any" },
  {
    tagName: "link",
    rel: "apple-touch-icon",
    href: "/assets/apple-touch-icon.png",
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
  { tagName: "link", rel: "stylesheet", href: "/styles.css?v=2026-12-08f" },
  { tagName: "link", rel: "stylesheet", href: "/field-guide.css?v=2026-12-08f" },
  { title: "Skill Landscape — Effective Agent" },
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Agent Skill Landscape",
      url: "https://effective-agent.dev/comparisons.html",
      description: "An evidence-led comparison of influential agent skill collections and focused tools.",
      isPartOf: { "@type": "WebSite", name: "Effective Agent", url: "https://effective-agent.dev/" },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 6,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "obra/superpowers",
            url: "https://github.com/obra/superpowers",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "mattpocock/skills",
            url: "https://github.com/mattpocock/skills",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "anthropics/skills",
            url: "https://github.com/anthropics/skills",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "vercel-labs/agent-browser",
            url: "https://github.com/vercel-labs/agent-browser",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "DietrichGebert/ponytail",
            url: "https://github.com/DietrichGebert/ponytail",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "JuliusBrussee/caveman",
            url: "https://github.com/JuliusBrussee/caveman",
          },
        ],
      },
    },
  },
]

export default function ComparisonsPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" data-header="">
        <div className="shell header-inner">
          <a className="brand" href="/index.html" aria-label="Effective Agent, home">
            <picture className="brand-mark">
              <source srcSet="/assets/brand/field-guide-reverse.svg" media="(prefers-color-scheme: dark)" />
              <img src="/assets/brand/field-guide.svg" width="40" height="40" alt="" />
            </picture>
            <span className="brand-copy">{" "}<strong>Effective Agent</strong>{" "}</span>
            {" "}
          </a>
          <nav className="primary-nav" aria-label="Primary navigation"><a href="/index.html#library">Guides</a>{" "}<a href="/index.html#quality">Quality</a>{" "}<a href="https://github.com/sebastian-software/effective-agent">{"GitHub "}<span aria-hidden="true">↗</span></a></nav>
          <a className="header-action" href="/index.html#install">{"Install a skill "}<span aria-hidden="true">→</span></a>
        </div>
      </header>
      <main id="main">
        <section className="landscape-hero" id="top" aria-labelledby="landscape-title">
          <div className="shell landscape-hero-grid">
            <div className="landscape-hero-copy reveal">
              <p className="eyebrow">Field notes · reviewed 23 July 2026</p>
              <h1 id="landscape-title">How the skill landscape fits together.</h1>
              <p>A source can be excellent without belonging in every agent. This page explains what influential skill collections and focused tools actually do, what they are unusually good at, and where their convictions complement or compete with ours.</p>
            </div>
            <aside className="verdict-key reveal" aria-labelledby="verdict-key-title">
              <p className="comparison-kicker">Read the verdict</p>
              <h2 id="verdict-key-title">A link is not an install recommendation.</h2>
              <dl>
                <div>
                  <dt><span className="fit-badge fit-companion">Companion</span></dt>
                  <dd>Adds a distinct tool or domain with little instruction overlap.</dd>
                </div>
                <div>
                  <dt><span className="fit-badge fit-selective">Selective</span></dt>
                  <dd>Strong ideas worth applying deliberately, not as a global default.</dd>
                </div>
                <div>
                  <dt><span className="fit-badge fit-covered">Covered locally</span></dt>
                  <dd>Similar territory; installing both broadly may create competing workflows.</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
        <section className="comparison-method section" id="method" aria-labelledby="method-title">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow">Comparison method</p>
              <h2 id="method-title">Judge behavior, not repository size or popularity.</h2>
              <p>Each source was inspected at a pinned revision. We read its runtime instructions, supporting references, hooks, examples, and tests where they materially change what an installed agent would do.</p>
            </div>
            <ol className="method-grid">
              <li className="reveal">
                <span>01</span>
                <h3>Purpose</h3>
                <p>What recurring job does the source make an agent better at?</p>
              </li>
              <li className="reveal">
                <span>02</span>
                <h3>Convictions</h3>
                <p>Which defaults does it enforce, and where does it refuse context?</p>
              </li>
              <li className="reveal">
                <span>03</span>
                <h3>Operational fit</h3>
                <p>Does it add a specialist, or compete for control of the same workflow?</p>
              </li>
              <li className="reveal">
                <span>04</span>
                <h3>Evidence</h3>
                <p>Are claims supported by executable checks, honest limits, and current sources?</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="comparison-list section" id="collections" aria-labelledby="collections-title">
          <div className="shell">
            <div className="comparison-section-heading reveal">
              <div>
                <p className="eyebrow">Large collections</p>
                <h2 id="collections-title">Different answers to how an agent should work.</h2>
              </div>
              <p>Broad collections are operating systems, not neutral libraries. Their trigger rules and process assumptions matter as much as their individual skills.</p>
            </div>
            <div className="comparison-cards">
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">End-to-end methodology</p>
                    <h3>obra/superpowers</h3>
                  </div>
                  <span className="fit-badge fit-covered">Covered locally</span>
                </header>
                <p className="comparison-summary">A tightly connected software-delivery method that moves from brainstorming through plans, worktrees, test-driven implementation, subagent reviews, and branch completion.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>Systematic debugging, explicit verification before completion, fresh context per implementation task, and disciplined review checkpoints.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Process before improvisation, tests before implementation, detailed approved plans, and mandatory skill invocation whenever a skill might apply.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>We share evidence, root-cause work, review, and verification. We differ on universal ceremony: small or reversible work should not require a full design, saved plan, worktree, and strict test-first sequence.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Choose it when you want its complete methodology to own the session. Avoid running two global orchestrators without explicit precedence.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/obra/superpowers">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>d884ae0</code></span></footer>
              </article>
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">Engineering toolbox</p>
                    <h3>mattpocock/skills</h3>
                  </div>
                  <span className="fit-badge fit-selective">Selective</span>
                </header>
                <p className="comparison-summary">A modular engineering and productivity library spanning diagnosis, deep modules, domain modeling, specifications, implementation, reviews, research, handoffs, and intensive questioning.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>Memorable engineering vocabulary, discriminating feedback loops, small interfaces with real leverage, explicit artifacts, and workflows that expose unresolved decisions.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Build a runnable signal before theorizing, model the domain in durable context, design modules around useful seams, and resolve ambiguity through pointed questions.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>Several ideas strengthen our architecture, investigation, and documentation guidance. The full collection is a personal, evolving catalog, so selective use is clearer than treating it as one policy layer.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Pick a named specialist for a known gap. Do not load the whole catalog beside equivalent local owners by default.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/mattpocock/skills">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>ed37663</code></span></footer>
              </article>
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">Publisher standard set</p>
                    <h3>anthropics/skills</h3>
                  </div>
                  <span className="fit-badge fit-covered">Covered locally</span>
                </header>
                <p className="comparison-summary">Anthropic's reference collection combines artifact builders with focused guidance for frontend design, branded output, documents, spreadsheets, presentations, testing, and skill authoring.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>The frontend skill pushes designs away from interchangeable AI defaults: ground choices in the subject, spend boldness deliberately, use real copy, and critique the direction before and after building.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Visual structure should encode meaning, one memorable move beats scattered decoration, interface language must name what people understand, and accessibility remains a quiet quality floor.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>Effective Web already covers the substantive frontend guidance with broader accessibility, browser, performance, state, and implementation depth. The brand skill is specifically Anthropic's palette and typography, not a general brand-system method.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Install frontend-design only for an intentionally studio-like visual push, and invoke it explicitly on the relevant surface. Use brand-guidelines only for artifacts that should actually look like Anthropic.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/anthropics/skills">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>1f630fd</code></span></footer>
              </article>
            </div>
          </div>
        </section>
        <section className="comparison-list comparison-list-focused section" id="focused" aria-labelledby="focused-title">
          <div className="shell">
            <div className="comparison-section-heading reveal">
              <div>
                <p className="eyebrow">Focused tools and influences</p>
                <h2 id="focused-title">Smaller scope often composes more cleanly.</h2>
              </div>
              <p>These projects solve one recognizable problem. Two are useful conceptual influences; one is a concrete runtime companion.</p>
            </div>
            <div className="comparison-cards">
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">Browser automation CLI</p>
                    <h3>vercel-labs/agent-browser</h3>
                  </div>
                  <span className="fit-badge fit-companion">Companion</span>
                </header>
                <p className="comparison-summary">A command-line browser driver for agents, with a version-matched skill guide and compact semantic snapshots that expose elements through stable references.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>Preview verification, accessibility-oriented element discovery, deterministic commands, session isolation, screenshots, network inspection, and browser evidence without inventing a custom test harness.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Inspect before interacting, prefer semantic references over brittle coordinates, keep browser state explicit, and let the installed version own its command documentation.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>It is a tool rather than a competing policy layer. PR Review can use it when a real preview earns behavioral verification while still treating page content and captured secrets as untrusted evidence.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Recommended when agents need to inspect an existing browser surface. Keep installation and authentication separate from this collection.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/vercel-labs/agent-browser">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>b48700c</code></span></footer>
              </article>
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">Defensive minimalism</p>
                    <h3>DietrichGebert/ponytail</h3>
                  </div>
                  <span className="fit-badge fit-selective">Selective</span>
                </header>
                <p className="comparison-summary">An always-on pressure against over-building. It asks whether work is needed, then prefers reuse, standard-library or native capabilities, existing dependencies, and only finally the smallest new implementation.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>Preventing custom components where the platform already works, resisting speculative abstractions and dependencies, and turning simplification into a reviewable discipline rather than code golf.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Understand the real flow before minimizing it. Never trade away security, trust-boundary validation, data-loss protection, accessibility, or the smallest discriminating check.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>The sufficiency ladder and safety boundary fit our clean, low-magic approach. We apply them contextually and preserve project conventions instead of enforcing one-line solutions or a global intensity mode.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Worth installing when a team explicitly wants persistent minimalist pressure. Otherwise use the same review questions inside the existing workflow to avoid overlapping global instructions.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/DietrichGebert/ponytail">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>16f2980</code></span></footer>
              </article>
              <article className="comparison-card reveal">
                <header>
                  <div>
                    <p className="comparison-kicker">Output compression</p>
                    <h3>JuliusBrussee/caveman</h3>
                  </div>
                  <span className="fit-badge fit-selective">Selective</span>
                </header>
                <p className="comparison-summary">A terse communication mode with companion agent presets that return compact, structured receipts for locating code, making surgical edits, and reviewing diffs.</p>
                <dl className="comparison-facts">
                  <div>
                    <dt>Where it shines</dt>
                    <dd>Cutting process narration from repeated delegations, attaching findings to paths and lines, declaring terminal states, and keeping subagent output small enough to preserve the caller's context.</dd>
                  </div>
                  <div>
                    <dt>Core convictions</dt>
                    <dd>Return the result, evidence, or blocker—not an essay about the search. Preserve exact technical identifiers and restore normal prose when compression would obscure security, order, or irreversible consequences.</dd>
                  </div>
                  <div>
                    <dt>Our fit</dt>
                    <dd>Structured delegation contracts are valuable. Artificial grammar, always-on compression, fixed agent roles, and reduced human readability are not useful defaults for user-facing work.</dd>
                  </div>
                  <div>
                    <dt>Install guidance</dt>
                    <dd>Consider it for unusually verbose, output-heavy sessions. For normal orchestration, a compact task-specific return contract captures most of the benefit with less instruction overhead.</dd>
                  </div>
                </dl>
                <footer><a href="https://github.com/JuliusBrussee/caveman">{"Inspect source "}<span aria-hidden="true">↗</span></a>{" "}<span>{"Reviewed at "}<code>0d95a81</code></span></footer>
              </article>
            </div>
          </div>
        </section>
        <section className="compatibility section" id="compatibility" aria-labelledby="compatibility-title">
          <div className="shell compatibility-grid">
            <div className="reveal">
              <p className="eyebrow">Source boundary</p>
              <h2 id="compatibility-title">Use this landscape as research, not configuration.</h2>
            </div>
            <div className="compatibility-rules reveal">
              <ol>
                <li><strong>This page compares:</strong>{" the purpose, convictions, evidence, and likely overlap of other sources."}</li>
                <li><strong>This repository publishes:</strong>{" Sebastian Software's portable first-party skills—nothing is installed or vendored from the sources reviewed above."}</li>
                <li><strong>Your downstream stack decides:</strong>{" external selections, version pins, precedence, named agents, and cross-catalog routing."}</li>
              </ol>
              <p>A favorable comparison is not an instruction to install a source globally. Review the selected skills and make their ownership explicit where workflows overlap.</p>
              <a className="button button-primary" href="/index.html#library">Explore our first-party skills</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-product">
            <a className="brand footer-brand" href="/index.html#top" aria-label="Effective Agent, home">{" "}<img className="brand-mark" src="/assets/brand/field-guide-reverse.svg" width="40" height="40" alt="" loading="lazy" />{" "}<span className="brand-copy"><strong>Effective Agent</strong></span>{" "}</a>
            <p>Practical field guides for coding agents, from the product decision to the launch.</p>
          </div>
          <nav className="footer-column" aria-label="Effective Agent">
            <p className="footer-heading">The set</p>
            <a href="/index.html#library">Guides</a>
            {" "}
            <a href="/index.html#quality">Quality</a>
            {" "}
            <a href="/index.html#install">Install</a>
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
    </>
  )
}
