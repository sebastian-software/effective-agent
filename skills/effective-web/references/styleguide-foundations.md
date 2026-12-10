# Style Guide Foundations

Use this module when authoring or reviewing the actual content of a style guide
so every section gives designers, engineers, and coding agents decision-grade
rules rather than a decorative catalog.

Keep technical depth at its owning reference — link rather than duplicating
algorithms or full checklists.

## 1. Scope, Registers, and Visual Principles

Open every style guide with boundaries that change downstream decisions:

- **Covered scope:** exact sites, apps, themes, modes (light, dark,
  forced-colors), locales/text directions, and supported browser baseline.
- **Surface registers:** state which surfaces are `operate` (task/workspace),
  `persuade` (marketing/landing), `read` (editorial/docs), or `experience`
  (media/showcase), and how density, accent coverage, and motion adjust between
  them ([Design Registers](design-registers.md)).
- **Decision-changing principles:** write 3–5 principles framed as explicit
  tradeoffs ("prioritize scan speed and data density over decorative white space
  on workspace views; reserve brand-colored fills for one primary action per
  view"). Drop generic slogans ("simple," "intuitive," "modern") that never
  reject a bad design choice, following
  [Specificity](design-planning-core.md#specificity).
- **The brief wins:** confirmed brand and project decisions override generic
  anti-pattern lists. Never let a stylistic advisory silently erase an accepted
  system choice, while still treating real accessibility or functional defects
  as findings rather than new rules.

## 2. Palettes, Color Roles, and Contrast Matrices

Isolated color swatches are the most common failure in style guides: they show
what colors exist without saying which pairs are legal or legible.

- **Separate primitive ramps from semantic roles:**
  - *Primitive palette* (internal system scale): organize into neutral,
    brand/accent, and status ramps (danger, warning, success, info), authored
    in a perceptual space such as OKLCH where supported, with chroma tapered
    near white and black to avoid garish extremes
    ([Color System and Theming](colour-system.md#build-from-roles)).
  - *Semantic role contract* (public API for product code): define roles by
    job — `surface` (page, raised, sunken, inverse), `text` (primary, muted,
    on-accent, on-status), `border` (subtle, default, strong), `action`
    (primary, secondary, destructive), `link`, `focus`, and `status`.
  - *Narrow component tokens:* document only where a component genuinely must
    diverge across brands or themes
    ([Design System Rules](design-system-rules.md#token-architecture-and-ownership)).
- **Publish allowed foreground/background pairs, not lone swatches:** For every
  supported theme (light, dark, high-contrast, brand variants), specify which
  text, icon, and border roles may sit on which surfaces, including interaction
  states (`default`, `hover`, `active`, `focus`, `disabled`) and
  `forced-colors` behavior.
- **Document coverage and hierarchy rules:** Document which coverage approach
  each register uses (focused accents, brand regions, or multiple role colors)
  and which cues must stay distinct, without imposing surface-percentage
  targets ([Choose Coverage by Purpose](colour-system.md#choose-coverage-by-purpose)).
- **Record contrast targets and gamut policy:**
  - Require WCAG 2.2 AA (`4.5:1` normal text, `3:1` large text and meaningful
    non-text UI/borders/icons) as the compliance floor, and note APCA as a
    supplementary perceptual check where used
    ([Color Accessibility](colour-accessibility.md)).
  - Document color format conventions (sRGB fallbacks, wide-gamut P3 gating
    with `@supports` + `@media (color-gamut: p3)`, `oklch()` / `color-mix()`
    interpolation space, and `light-dark()` vs. explicit theme attributes) so
    contributors do not mix incompatible notations.
- **State explicit color anti-examples and semantic references:** Avoid bare
  hex codes in prose — pair each color with its semantic token name and
  functional role (for example, `--color-text-primary` for primary body text),
  including a literal value only when no canonical token file exists yet or
  when generated mechanically from that source. Call out concrete mistakes
  ("never use `brand-500` for body text on light surfaces," "never derive dark
  mode by inverting light hex steps," "never convey error or required status by
  border color alone").

## 3. Typography Specimens and Scale Rules

A type section must show how text behaves in real layouts, not just list font
families:

- **Role-based scale:** Map semantic roles (display, page title, section
  heading, subsection, body, UI label, helper/caption, code/mono, tabular
  numeric) to family, weight, size (including fluid `clamp()` bounds if used),
  line height, letter spacing, and maximum measure.
- **Real content specimens:** Render realistic short and long headlines,
  multi-paragraph prose, inline links, bulleted/numbered lists, captions, and
  numbers/tables — never Lorem Ipsum, which hides line-wrap and hierarchy
  flaws.
- **Web font delivery and provenance:** Document fallback stacks with metric
  adjustments where relevant, loading strategy (`font-display`, subsetting,
  preloading), variable vs. static weights, and font license source/scope
  ([Typography System](typography-system.md)).
- **Pairing and hierarchy guardrails:** State heading-level vs. visual-style
  separation (semantic `<h1>`–`<h6>` independent of display size), minimum
  body size, and when monospace or `font-variant-numeric: tabular-nums` is
  mandatory (tables, prices, timestamps, metrics).

## 4. Spacing, Layout Grids, and Density

Numeric spacing ladders (`4, 8, 12, 16, 24, 32...`) without usage rules still
produce inconsistent layouts.

- **Semantic spacing roles:** Group scale steps by job — tight internal padding
  (related icon + label), control padding, sibling gaps inside a group, group
  separation, and section rhythm — and document density modes (`compact`,
  `default`, `comfortable`) when the product supports them.
- **Layout containers and responsive strategy:** Document max page/prose
  widths, grid columns, gutters, outer margins, and where layout adapts via
  breakpoints versus container queries
  ([Layout Foundations](layout-foundations.md)).
- **Narrow-screen and safe-area behavior:** Show concrete narrow-viewport
  reflow (navigation collapse, stacked actions, table handling, sticky bars)
  and safe-area insets where mobile web or embedded views apply.

## 5. Shape, Borders, Elevation, and Stacking

- **Radii and nested geometry:** Define the small radius scale (controls,
  cards, badges/pills, dialogs) and the nested-radius rule (`inner = outer -
  padding`) so coupled radii do not look visually pinched.
- **Borders vs. shadows:** Specify when separation uses hairline borders,
  tonal surface steps, or elevation shadows — especially in dark mode, where
  surface lightness and subtle borders replace heavy drop shadows.
- **Stacking / z-index layers:** Publish a small named layer scale (base,
  sticky header/sidebar, dropdown/popover, modal backdrop, modal dialog,
  toast/alert) and show how sticky chrome interacts with anchor scrolling
  (`scroll-margin-top`) and focus visibility.

## 6. Brand Assets, Iconography, and Imagery

- **Logo and wordmark system:** Link canonical SVG/vector sources; specify
  lockup variants (full, compact, mark-only), minimum rendered sizes, clear
  space, approved backgrounds (light, dark, monochrome, photography), and
  forbidden alterations.
- **Iconography contract:** Name the owning icon family, canonical sizes
  (aligned to type/controls), stroke weight, `currentColor` inheritance,
  optical alignment, and accessibility rule (decorative `aria-hidden="true"`
  vs. standalone control accessible name).
- **Imagery, illustration, and media:** Document art direction or subject
  treatment, approved aspect ratios, crop/focal-point rules, lazy-loading and
  placeholder behavior, accessible alt-text expectations, and asset
  licensing/provenance requirements.

## 7. Components, States, and Composition Recipes

Avoid documenting every component property twice; link executable stories and
focus prose on usage judgment:

- **Per-component contract:** State component purpose, when to use it vs. near
  neighbors (for example, `Link` vs. `Button`, `Dialog` vs. `Popover`, `Banner`
  vs. `Toast`), approved variants, required slots/props, and **anti-examples**.
- **Complete reachable states:** Cover `default`, `hover`, `focus-visible`,
  `active`, `disabled`, `loading`, `empty`, `error`, `success`, and
  permission-limited states where users can reach them — backed by named
  stories ([Storybook Component Testing](storybook-component-testing.md)).
- **Supported compositions:** Document approved combinations of primitives,
  layout helpers, and utilities (such as page header + breadcrumbs + primary
  action, form field + helper text + inline validation, or toolbar + filter
  chips) per
  [Agent-readable system contracts](design-system-rules.md#agent-readable-system-contracts).

## 8. Page Patterns, Edge Cases, and Accessibility Proof

Components that look clean in isolation still break when composed with real
content:

- **Representative page patterns:** Document key templates for the product
  (such as homepage, article/docs page, data workspace, form/checkout, settings,
  and error/404 page) with hierarchy annotations and links to live examples.
- **Content and CMS stress cases:** Show how patterns handle long titles,
  missing thumbnails, zero/empty data, dense tables, realistic translation
  expansion — especially for short labels — and RTL mirroring where supported
  ([Internationalization and RTL](i18n-rtl.md)).
- **Accessibility and resilience baseline:** State the project's target
  (WCAG 2.2 AA by default) and verification methods — keyboard flow, focus
  visibility near sticky chrome, touch target sizes, 200% text resize/reflow,
  status cues beyond color, `prefers-reduced-motion`, `prefers-contrast`,
  `forced-colors`, media captions/controls, and print output where supported.
- **Copy boundaries:** Keep interface labels, empty-state phrasing, validation
  errors, and confirmation copy aligned with [Interface Copy](route-copy.md).
  Link to `effective-writing` for editorial house style and locale punctuation,
  `effective-marketing` for brand messaging and commercial copy, and
  `effective-product` for durable voice and communication ADRs.

## Minimum Viable Guide vs. Full System

Scale the sections proportionally to the project:

- **Minimum viable guide (small site):** Scope & principles, semantic color-role
  pair table, real-copy typography specimen, spacing/layout rhythm, core
  controls/states, 2–3 representative page patterns, accessibility baseline, and
  source links.
- **Full system guide (product / multi-brand):** Add primitive-to-semantic token
  architecture, multi-theme matrices, executable component catalog with typed
  stories, composition recipes, governance/deprecation rules, and automated CI
  checks.
