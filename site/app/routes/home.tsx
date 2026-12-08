import type { ArdoMetaFunction } from "ardo/runtime"

import type { PageHandle } from "../page"

export const handle: PageHandle = { bodyClass: "home" }

export const meta: ArdoMetaFunction = () => [
  { name: "color-scheme", content: "light" },
  { name: "theme-color", content: "#f4f6f9" },
  {
    name: "description",
    content: "Eight open-source Agent Skills for Claude Code, Codex, Gemini CLI, and other agents: product, web, engineering, delivery, marketing, writing, image, and video. Each guide loads only the references a task needs.",
  },
  { property: "og:type", content: "website" },
  {
    property: "og:title",
    content: "Effective Agent — Show your agent what good work looks like",
  },
  {
    property: "og:description",
    content: "8 practice-built skills, 427 focused references, and 3 optional instruction packs. Field guides for AI agents, from the product decision to the launch.",
  },
  { property: "og:url", content: "https://effective-agent.dev/" },
  { property: "og:site_name", content: "Effective Agent" },
  { property: "og:image", content: "https://effective-agent.dev/assets/og-card.png" },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  {
    property: "og:image:alt",
    content: "Effective Agent — Show your agent what good work looks like. An illustrated collection of field guides.",
  },
  { name: "twitter:card", content: "summary_large_image" },
  {
    name: "twitter:title",
    content: "Effective Agent — Show your agent what good work looks like",
  },
  {
    name: "twitter:description",
    content: "8 practice-built skills, 427 focused references, and 3 optional instruction packs. Field guides for AI agents, from the product decision to the launch.",
  },
  { name: "twitter:image", content: "https://effective-agent.dev/assets/og-card.png" },
  {
    name: "twitter:image:alt",
    content: "Effective Agent — Show your agent what good work looks like. An illustrated collection of field guides.",
  },
  { tagName: "link", rel: "canonical", href: "https://effective-agent.dev/" },
  { tagName: "link", rel: "icon", href: "assets/favicon.svg", type: "image/svg+xml" },
  {
    tagName: "link",
    rel: "icon",
    href: "assets/favicon-32.png",
    type: "image/png",
    sizes: "32x32",
  },
  { tagName: "link", rel: "icon", href: "favicon.ico", sizes: "any" },
  {
    tagName: "link",
    rel: "apple-touch-icon",
    href: "assets/apple-touch-icon.png",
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
  { tagName: "link", rel: "stylesheet", href: "styles.css?v=2026-12-08f" },
  { tagName: "link", rel: "stylesheet", href: "field-guide.css?v=2026-12-08f" },
  { tagName: "link", rel: "stylesheet", href: "home.css?v=2026-12-08f" },
  { title: "Effective Agent — Agent Skills for product, code, and launch" },
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Effective Agent",
      url: "https://effective-agent.dev/",
      description: "Eight open-source Agent Skills for Claude Code, Codex, Gemini CLI, and other agents: product, web, engineering, delivery, marketing, writing, image, and video. Each guide loads only the references a task needs.",
      isPartOf: {
        "@type": "WebSite",
        name: "Sebastian Software Open Source",
        url: "https://oss.sebastian-software.com/",
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 8,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Effective Product",
            url: "https://effective-agent.dev/skills/effective-product/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Effective Web",
            url: "https://effective-agent.dev/skills/effective-web/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Effective Engineering",
            url: "https://effective-agent.dev/skills/effective-engineering/",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Effective Delivery",
            url: "https://effective-agent.dev/skills/effective-delivery/",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Effective Marketing",
            url: "https://effective-agent.dev/skills/effective-marketing/",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Effective Writing",
            url: "https://effective-agent.dev/skills/effective-writing/",
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "Effective Image",
            url: "https://effective-agent.dev/skills/effective-image/",
          },
          {
            "@type": "ListItem",
            position: 8,
            name: "Effective Video",
            url: "https://effective-agent.dev/skills/effective-video/",
          },
        ],
      },
    },
  },
]

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" data-header="">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Effective Agent, home">{" "}<img className="brand-mark" src="assets/brand/field-guide.svg" width="40" height="40" alt="" />{" "}<span className="brand-copy">{" "}<strong>Effective Agent</strong>{" "}</span>{" "}</a>
          <nav className="primary-nav" aria-label="Primary navigation"><a href="#how">How it works</a>{" "}<a href="#library">Guides</a>{" "}<a href="#quality">Quality</a>{" "}<a href="https://github.com/sebastian-software/effective-agent">{"GitHub "}<span aria-hidden="true">↗</span></a></nav>
          <a className="header-action" href="#install">{"Install "}<span aria-hidden="true">→</span></a>
        </div>
      </header>
      <main id="main">
        <section className="masthead" id="top" aria-labelledby="hero-title">
          <div className="shell masthead-grid">
            <div className="masthead-copy">
              <p className="masthead-kicker">Open-source Agent Skills · Claude Code, Codex, Gemini</p>
              <h1 id="hero-title">Show your agent what good work looks&nbsp;like.</h1>
              <p className="masthead-intro">Eight field guides, one per discipline. Each gives your agent the decisions, common mistakes, and checks of people who do the work: for the product call, the code, the review, and the launch.</p>
              <div className="installer" data-tabs="">
                <div className="installer-tabs" role="tablist" aria-label="Install options"><button id="install-tab-set" type="button" role="tab" aria-selected="true" aria-controls="install-panel-set" tabIndex={0}>All eight</button>{" "}<button id="install-tab-skill" type="button" role="tab" aria-selected="false" aria-controls="install-panel-skill" tabIndex={-1}>One guide</button>{" "}<button id="install-tab-dalo" type="button" role="tab" aria-selected="false" aria-controls="install-panel-dalo" tabIndex={-1}>DALO</button></div>
                <div className="installer-panel" id="install-panel-set" role="tabpanel" aria-labelledby="install-tab-set" tabIndex={0}>
                  <div className="installer-command"><code id="hero-command">npx skills add sebastian-software/effective-agent --all</code>{" "}<button className="copy-button" type="button" data-copy-target="hero-command" aria-label="Copy the full-set install command"><span data-copy-label="">Copy</span></button></div>
                  <p className="installer-note">Free under MIT or Apache-2.0. A guide loads only when a request needs it.</p>
                </div>
                <div className="installer-panel" id="install-panel-skill" role="tabpanel" aria-labelledby="install-tab-skill" tabIndex={0} hidden>
                  <div className="installer-command"><code id="hero-skill-command">npx skills add sebastian-software/effective-agent --skill effective-web</code>{" "}<button className="copy-button" type="button" data-copy-target="hero-skill-command" aria-label="Copy the single-skill install command"><span data-copy-label="">Copy</span></button></div>
                  <p className="installer-note">{"Swap "}<code>effective-web</code>{" for any guide in the "}<a href="#library">index</a>.</p>
                </div>
                <div className="installer-panel" id="install-panel-dalo" role="tabpanel" aria-labelledby="install-tab-dalo" tabIndex={0} hidden>
                  <div className="installer-command"><code id="hero-dalo-command">{"curl -fsSL https://dalo.sh/install.sh | sh\ndalo source add-catalog sebastian https://github.com/sebastian-software/effective-agent.git"}</code>{" "}<button className="copy-button" type="button" data-copy-target="hero-dalo-command" aria-label="Copy the DALO starter commands"><span data-copy-label="">Copy</span></button></div>
                  <p className="installer-note">{"DALO is our skill manager: pinned, reviewed versions across agents. "}<a href="#install">Full setup below</a>.</p>
                </div>
              </div>
              <div className="masthead-actions"><a className="text-link" href="#how">{"See how a guide works "}<span aria-hidden="true">→</span></a>{" "}<a className="text-link" href="#library">{"Browse the eight guides "}<span aria-hidden="true">→</span></a></div>
            </div>
            <figure className="masthead-plate">
              <picture>
                <source media="(max-width: 640px)" srcSet="assets/illustrations/field-guide-desk-compact.png" width="1066" height="840" />
                <img src="assets/illustrations/field-guide-desk.png" width="1536" height="840" fetchPriority="high" alt="A laptop with code on an oak desk, beside three field guides, an open notebook with a checklist, an architecture sketch, a phone, and a coffee mug." />
              </picture>
            </figure>
          </div>
        </section>
        <section className="seal-band" aria-labelledby="seal-band-title">
          <div className="shell seal-band-grid">
            <div className="seal-band-seals">
              <img src="assets/seals/claude.svg" width="132" height="132" alt="Tuned for Claude — Sebastian Software" />
              {" "}
              <img src="assets/seals/codex.svg" width="132" height="132" alt="Tuned for Codex — Sebastian Software" />
              {" "}
              <img src="assets/seals/gemini.svg" width="132" height="132" alt="Tuned for Gemini — Sebastian Software" />
              <p id="seal-band-title">{"Tuned for Claude, Codex, and Gemini. "}<a href="#quality">What this means</a></p>
            </div>
            <dl className="proof-row" aria-label="Collection facts">
              <div>
                <dt>guides, one per discipline</dt>
                <dd>8</dd>
              </div>
              <div>
                <dt>references, loaded only when a task needs them</dt>
                <dd>427</dd>
              </div>
              <div>
                <dt>written scenarios that define a good answer</dt>
                <dd>660</dd>
              </div>
              <div>
                <dt>or Apache-2.0. Read every line.</dt>
                <dd className="proof-text">MIT</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="flow section" id="how" aria-labelledby="how-title">
          <div className="shell">
            <div className="chapter-head">
              <p className="eyebrow">How it works</p>
              <div>
                <h2 id="how-title">Your request opens the right chapter.</h2>
                <p>A long instruction file competes with your task for the agent’s attention. Each guide starts with a short entry point instead. It matches your request to a route and loads only the references that route names. The rest of the guide stays on the shelf.</p>
              </div>
            </div>
            <ol className="flow-steps">
              <li className="flow-step">
                <p className="flow-number" aria-hidden="true">01</p>
                <h3>You ask for an outcome</h3>
                <p>Plain words, the way you would brief a colleague. No templates, no special syntax.</p>
                <div className="flow-artifact flow-artifact-prompt">
                  <p>“Improve this checkout on mobile. Fix keyboard access and verify the error states.”</p>
                </div>
              </li>
              <li className="flow-step">
                <p className="flow-number" aria-hidden="true">02</p>
                <h3>The guide picks the chapters</h3>
                <p>Effective Web reads its 78-line entry point and follows three of its 27 routes.</p>
                <div className="flow-artifact flow-artifact-routes">
                  <p className="flow-artifact-label"><code>effective-web</code></p>
                  <ul>
                    <li>Forms UX</li>
                    <li>Accessibility and HTML</li>
                    <li>Error and Loading States</li>
                  </ul>
                </div>
              </li>
              <li className="flow-step">
                <p className="flow-number" aria-hidden="true">03</p>
                <h3>The agent checks its work</h3>
                <p>Each guide carries the checks of its discipline. When rendering matters, Effective Web asks for browser evidence.</p>
                <div className="flow-artifact flow-artifact-checks">
                  <ul>
                    <li>Keyboard path through checkout</li>
                    <li>Errors stay next to their fields</li>
                    <li>Rendered and checked at mobile width</li>
                  </ul>
                </div>
              </li>
            </ol>
            <p className="flow-note">An illustrative walkthrough using the real Effective Web routes. What your agent loads depends on the request.</p>
          </div>
        </section>
        <section className="guide-index section" id="library" aria-labelledby="library-title">
          <div className="shell">
            <div className="chapter-head">
              <p className="eyebrow">The guides</p>
              <div>
                <h2 id="library-title">From the first idea to the launch film.</h2>
                <p>Each guide owns one discipline and names the guide that takes over next. Install all eight, or start with the one your next task needs.</p>
              </div>
            </div>
            <table className="guide-table">
              <caption className="sr-only">The eight Effective Agent guides by stage of work</caption>
              <thead>
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">Guide</th>
                  <th scope="col">Covers</th>
                  <th scope="col">Try asking</th>
                </tr>
              </thead>
              <tbody>
                <tr data-skill="effective-product" data-stage="decide">
                  <td className="guide-stage">Decide</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-product/index.html">Effective Product</a><small>11 routes · 44 references</small></th>
                  <td className="guide-covers">Research, strategy, scope, pricing, naming, and decision records</td>
                  <td className="guide-ask">“Compare these customer interviews with our roadmap. Which problem should we tackle next?”</td>
                </tr>
                <tr data-skill="effective-web" data-stage="build">
                  <td className="guide-stage">Build</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-web/index.html">Effective Web</a><small>27 routes · 148 references</small></th>
                  <td className="guide-covers">Design, CSS, React, accessibility, performance, and browser verification</td>
                  <td className="guide-ask">“Improve this checkout on mobile. Fix keyboard access and verify the error states.”</td>
                </tr>
                <tr data-skill="effective-engineering" data-stage="build">
                  <td className="guide-stage">Build</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-engineering/index.html">Effective Engineering</a><small>10 routes · 37 references</small></th>
                  <td className="guide-covers">Architecture, APIs, data, Rust and TypeScript, and focused tests</td>
                  <td className="guide-ask">“Make our webhook handler idempotent and test duplicate deliveries.”</td>
                </tr>
                <tr data-skill="effective-delivery" data-stage="ship">
                  <td className="guide-stage">Ship</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-delivery/index.html">Effective Delivery</a><small>11 routes · 51 references</small></th>
                  <td className="guide-covers">Audits, plans, PR review, ports, dependency updates, and documentation</td>
                  <td className="guide-ask">“Review this PR for regressions and return the findings here.”</td>
                </tr>
                <tr data-skill="effective-marketing" data-stage="tell">
                  <td className="guide-stage">Tell</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-marketing/index.html">Effective Marketing</a><small>19 routes · 81 references</small></th>
                  <td className="guide-covers">Positioning, copy, SEO/GEO strategy, acquisition, consultative sales, and CRM</td>
                  <td className="guide-ask">“We get enough inquiries but few sales. Find the bottleneck and plan next week.”</td>
                </tr>
                <tr data-skill="effective-writing" data-stage="tell">
                  <td className="guide-stage">Tell</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-writing/index.html">Effective Writing</a><small>12 routes · 57 references</small></th>
                  <td className="guide-covers">Articles, technical concepts, team messages, and locale typography in English and German</td>
                  <td className="guide-ask">“Turn these engineering notes into a short German article.”</td>
                </tr>
                <tr data-skill="effective-image" data-stage="show">
                  <td className="guide-stage">Show</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-image/index.html">Effective Image</a><small>3 routes · 4 references</small></th>
                  <td className="guide-covers">Natural portrait retouch, cleanup and composites, and photoreal scenes</td>
                  <td className="guide-ask">“Retouch these portraits consistently and keep the skin texture natural.”</td>
                </tr>
                <tr data-skill="effective-video" data-stage="show">
                  <td className="guide-stage">Show</td>
                  <th className="guide-name" scope="row"><a href="skills/effective-video/index.html">Effective Video</a><small>5 routes · 5 references</small></th>
                  <td className="guide-covers">Product films in code: picture, voiceover, score, mix, and delivery</td>
                  <td className="guide-ask">“Make a 60-second product film with an English voiceover and calm piano.”</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="handoff section" id="seo-geo" aria-labelledby="handoff-title">
          <div className="shell">
            <div className="chapter-head">
              <p className="eyebrow">Handoffs</p>
              <div>
                <h2 id="handoff-title">Some questions need two guides.</h2>
                <p>Search visibility is one of them. Effective Marketing decides which questions deserve a page and how to measure the result. Effective Web makes sure the published site serves that page to search engines and AI answers.</p>
              </div>
            </div>
            <div className="handoff-grid">
              <div className="handoff-brief">
                <p className="handoff-label">Try asking</p>
                <blockquote>Audit my site, prioritize search opportunities, and verify the fixes. Separate AI mentions and citations from visits and qualified leads.</blockquote>
                <div className="handoff-pair" aria-label="How the two guides share the work"><a className="handoff-guide" href="skills/effective-marketing/index.html#seo-geo">{" "}<span className="handoff-role">Plans</span>{" "}<strong>Effective Marketing</strong>{" "}<span>Opportunities, pages, claims, and outcomes</span>{" "}</a>{" "}<span className="handoff-arrow" aria-hidden="true">→</span>{" "}<a className="handoff-guide" href="skills/effective-web/index.html#seo-search">{" "}<span className="handoff-role">Verifies</span>{" "}<strong>Effective Web</strong>{" "}<span>Crawler access, canonicals, structured data, and releases</span>{" "}</a></div>
              </div>
              <ol className="quality-list">
                <li>
                  <h3>Find the opportunity</h3>
                  <p>Start from audience questions, current search results, and the pages you already have.</p>
                </li>
                <li>
                  <h3>Build useful pages</h3>
                  <p>Plan comparisons and decision pages with supported claims, honest tradeoffs, and evidence worth citing.</p>
                </li>
                <li>
                  <h3>Verify live delivery</h3>
                  <p>After a release, check crawler access, canonicals, structured data, and unexpected indexing changes.</p>
                </li>
                <li>
                  <h3>Measure and correct</h3>
                  <p>Track answer accuracy, citations, referrals, and leads separately. Trace a wrong fact back to its source.</p>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="quality section" id="quality" aria-labelledby="quality-title">
          <div className="shell">
            <div className="chapter-head">
              <p className="eyebrow">Quality</p>
              <div>
                <h2 id="quality-title">Maintained like code.</h2>
                <p>Guidance goes stale and drifts out of scope. Each guide is reviewed, routed, and rechecked the way a maintained codebase is.</p>
              </div>
            </div>
            <div className="quality-grid">
              <aside className="tuning-note" aria-labelledby="tuning-title">
                <h3 id="tuning-title">What “tuned for” means</h3>
                <p>In October 2026 we audited every guide against the current prompting guidance for Claude (Opus 5.5) and Codex (GPT-6): no dated scaffolds or shouting, clear routing, and verification matched to the task. In December 2026 we ran the same review against Gemini (Gemini 4 Neon and Flash), removed provider-locked tooling, and checked all 88 blind routing cases (88/88 on Neon, 86/88 on Flash).</p>
                <p className="tuning-fine">The seals are Sebastian Software’s own labels, not an endorsement by Anthropic, OpenAI, or Google. Results depend on the model, tools, and task.</p>
                <a className="text-link" href="https://github.com/sebastian-software/effective-agent/blob/main/docs/review-scenarios.md">{"Read our review approach "}<span aria-hidden="true">↗</span></a>
              </aside>
              <ol className="quality-list">
                <li>
                  <h3>Focused context</h3>
                  <p>Entry points stay short and route into specialist references. Print calibration or an advanced Rust topic stays out of tasks that don’t need it.</p>
                </li>
                <li>
                  <h3>Clear handoffs</h3>
                  <p>Eighty-eight routing cases check that a request reaches the guide that owns it. Every guide names the neighbor that takes over.</p>
                </li>
                <li>
                  <h3>Defined behavior</h3>
                  <p>Written scenarios describe what a good answer does, from refusing invented evidence to leaving publication in your hands.</p>
                </li>
                <li>
                  <h3>Kept current</h3>
                  <p>Pushes run a reference audit, CI checks every link, and a monthly job flags browser-support and vendor facts that are due for a recheck.</p>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="install section" id="install" aria-labelledby="install-title">
          <div className="shell">
            <div className="chapter-head">
              <p className="eyebrow">Install</p>
              <div>
                <h2 id="install-title">Ready in one command.</h2>
                <p>Both paths work with Claude Code, Codex, Gemini CLI, and other agents that support Agent Skills. Take all eight guides or just the one you need.</p>
              </div>
            </div>
            <div className="install-columns">
              <article className="install-option install-option-dalo">
                <div className="install-option-head">
                  <img src="assets/brand/dalo-mark.svg" width="56" height="49" alt="" />
                  <div>
                    <h3>Managed with DALO</h3>
                    <p className="install-option-kicker">For teams and several agents</p>
                  </div>
                </div>
                <p>DALO is our skill manager. Pin reviewed versions, keep several agents in sync, and add the optional standing instructions when you want them.</p>
                <div className="code-block code-block-multiline"><code id="dalo-command">{"curl -fsSL https://dalo.sh/install.sh | sh\ndalo init\ndalo target link codex\ndalo source add-catalog sebastian https://github.com/sebastian-software/effective-agent.git\ndalo source select sebastian effective-web\ndalo approve skill sebastian:effective-web\ndalo sync"}</code>{" "}<button className="copy-button" type="button" data-copy-target="dalo-command" aria-label="Copy DALO setup commands"><span data-copy-label="">Copy</span></button></div>
                <details className="optional-packs">
                  {" "}
                  <summary>Optional: add the standing instructions</summary>
                  <p>{"Three instruction packs add conventions across tasks: request and completion, documentation truth, and team communication. Every guide works without them. "}<a href="https://github.com/sebastian-software/effective-agent/blob/main/docs/adr/0005-first-party-instruction-packs.md">Read the collection boundary</a>.</p>
                  <div className="code-block code-block-multiline"><code id="optional-instructions-command">{"dalo instructions enable sebastian:request-and-completion --target codex\ndalo instructions enable sebastian:documentation-truth --target codex\ndalo instructions enable sebastian:team-communication --target codex --target claude"}</code>{" "}<button className="copy-button" type="button" data-copy-target="optional-instructions-command" aria-label="Copy optional instruction pack commands"><span data-copy-label="">Copy</span></button></div>
                </details>
                <div className="install-links"><a href="https://dalo.sh">{"dalo.sh "}<span aria-hidden="true">↗</span></a>{" "}<a href="https://github.com/sebastian-software/effective-agent/blob/main/docs/dalo.md">{"DALO setup guide "}<span aria-hidden="true">↗</span></a></div>
              </article>
              <article className="install-option">
                <div className="install-option-head">
                  <div>
                    <h3>Quick install</h3>
                    <p className="install-option-kicker">skills CLI · needs Node.js</p>
                  </div>
                </div>
                <p>Add one guide or all eight to any agent environment that supports Agent Skills.</p>
                <div className="code-block"><code id="skills-command">npx skills add sebastian-software/effective-agent --skill effective-web</code>{" "}<button className="copy-button" type="button" data-copy-target="skills-command" aria-label="Copy skills CLI command"><span data-copy-label="">Copy</span></button></div>
                <p className="method-note">{"Swap "}<code>effective-web</code>{" for any guide name, or pass "}<code>--all</code>{" for the full set."}</p>
              </article>
            </div>
          </div>
        </section>
        <section className="makers section" aria-labelledby="makers-title">
          <div className="shell makers-grid">
            <article className="maker">
              <div className="maker-plate"><img src="assets/brand/logo-software.svg" width="240" height="47" alt="Sebastian Software" loading="lazy" /></div>
              <h2 id="makers-title">Professional practice, made portable.</h2>
              <p>Sebastian Software builds products, open-source projects, and agent tools. Effective Agent is how we work, written down so your agent can use it too.</p>
              <div className="maker-links"><a className="text-link" href="https://oss.sebastian-software.com/">{"More open source "}<span aria-hidden="true">↗</span></a>{" "}<a className="text-link" href="https://sebastian-software.com/">{"Sebastian Software "}<span aria-hidden="true">↗</span></a></div>
            </article>
            <article className="maker" aria-labelledby="consulting-title">
              <div className="maker-plate"><img src="assets/brand/logo-consulting.svg" width="240" height="40" alt="Sebastian Consulting" loading="lazy" /></div>
              <h3 id="consulting-title">Bringing agents into your engineering team?</h3>
              <p>Sebastian Consulting helps teams with software architecture, engineering, and technical direction, including agentic software development.</p>
              <div className="maker-links"><a className="text-link" href="https://sebastian-consulting.com/">{"Meet Sebastian Consulting "}<span aria-hidden="true">↗</span></a></div>
            </article>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-product">
            <a className="brand footer-brand" href="index.html#top" aria-label="Effective Agent, home">{" "}<img className="brand-mark" src="assets/brand/field-guide-reverse.svg" width="40" height="40" alt="" loading="lazy" />{" "}<span className="brand-copy"><strong>Effective Agent</strong></span>{" "}</a>
            <p>Field guides for AI agents, from the product decision to the launch.</p>
          </div>
          <nav className="footer-column" aria-label="Effective Agent">
            <p className="footer-heading">The set</p>
            <a href="index.html#how">How it works</a>
            {" "}
            <a href="index.html#library">Guides</a>
            {" "}
            <a href="index.html#quality">Quality</a>
            {" "}
            <a href="index.html#install">Install</a>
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
