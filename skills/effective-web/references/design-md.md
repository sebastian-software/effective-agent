# DESIGN.md and Token Handoff

`DESIGN.md` is a version-controlled, repository-resident design contract read
by both humans and AI coding agents. A small project can keep its essential
style guide directly in `DESIGN.md`; a larger product should use `DESIGN.md` as
a concise, high-signal entry point that states usage rules and links to
canonical tokens, components, and executable stories.

## Treat `DESIGN.md` as Optional, Not Authoritative Over Code

- **Filename is not authority:** Missing `DESIGN.md` never makes an existing
  product greenfield ([Design Planning Core](design-planning-core.md#use-existing-context)).
  Inspect shipped tokens, components, and rendered pages before creating or
  updating one.
- **Keep it concise:** Keep a root `DESIGN.md` short enough to read in one
  pass. Keep raw token dumps and full component API mirrors in their owning
  files so the entry point stays readable and easy to maintain.
- **Scope accurately:** Preserve the repository's established location. In a
  monorepo, keep shared visual-system contracts at the design-system package
  root and app-specific overrides or surface registers in the app directory.

## Before Code vs. Code-Backed `DESIGN.md`

- **Before code exists:** Mark unbuilt direction as **proposed**
  ([Style Guide Lifecycle](styleguide-lifecycle.md#greenfield-pilot-before-scaling)),
  keep Stitch frontmatter to `name` and `description`, and omit nonexistent
  components or fabricated tokens. Never overwrite coherent incumbent code with
  a pre-implementation draft.
- **When code exists:** Capture only durable, reused tokens, incumbent names,
  formats, and component APIs verified from stylesheets, token files,
  components, and rendered surfaces. Preserve the project's existing scale keys
  and CSS color notation (`oklch()`, `rgb()`, `hsl()`, hex) instead of renaming
  them to generic defaults or splitting the source of truth.

## Choose the Format

Select the format that matches the project's existing tooling and consumers:

1. **Plain Markdown (default for most repositories):**
   Use standard Markdown when humans and coding agents read repository files
   directly and no external tool requires a rigid schema. Organize around:
   scope and register, design principles/tradeoffs, semantic color and theme
   roles, typography and spacing contracts, approved component imports and
   composition rules, explicit guardrails (*Do / Don't* anti-examples), and
   links to canonical sources.
2. **Google Labs `DESIGN.md` / Stitch format:**
   Use this structured format when the workflow integrates with Google Stitch
   or runs `@google/design.md` tooling. As of December 2026, Google Labs
   publishes the specification and CLI (`@google/design.md` / `designmd`) in
   **alpha**, so field names and lint rules may change without a major version
   bump — pin the CLI version in CI.
   - **Two-layer structure:** YAML frontmatter or interleaved YAML code blocks
     carry machine-readable tokens (inspired by W3C DTCG, supporting
     `{path.to.token}` references), while Markdown prose explains design intent,
     usage constraints, and component guardrails.
   - **Canonical section order:** Use the spec's standard `##` headings in its
     fixed order (`Overview` through `Do's and Don'ts`, including `Motion` and
     `Voice & Content Strategy`) and omit irrelevant sections instead of
     inventing filler. Keep durable voice and communication direction owned by
     ADRs in `effective-product`, linking or summarizing rather than turning
     `DESIGN.md` into the voice authority.
   - **Schema limits to respect:** Token references use `{path.to.token}` and
     must point to a value, not a group. `motion` is its own frontmatter token
     group (`duration`, `delay`, `timingFunction`). Component sub-tokens
     validate a small property set (`backgroundColor`, `textColor`,
     `typography`, `rounded`, `padding`, `size`, `height`, `width`); other
     properties lint with a warning, so keep shadows, focus rings, and backdrop
     effects in the Markdown body or canonical CSS tokens.
   - **CLI workflow:** use `lint` to validate schema structure, broken token
     references, and WCAG contrast pairs (with CI-friendly exit codes);
     `export` to emit Tailwind (v3/v4), CSS custom properties, or W3C DTCG
     JSON; `diff` to catch token mutations and finding regressions across
     versions; and `spec` to inspect the active schema rules.
   - Sources: [Google Labs DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) ·
     [Google Labs DESIGN.md repository](https://github.com/google-labs-code/design.md)
3. **W3C Design Tokens Format Module (`2025.10`) as canonical source:**
   The W3C Design Tokens Community Group `2025.10` specification is a stable,
   vendor-neutral standard covering the Format module, Color module (aligned
   with CSS Color 4, OKLCH, and Display P3), and Resolver module for themes
   and multi-brand contexts ([Design Tokens Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/) ·
   [DTCG 2025.10 Technical Reports](https://www.designtokens.org/TR/2025.10/)).
   When a team already maintains DTCG JSON (for example via Style Dictionary or
   Terrazzo), keep DTCG canonical and generate or project CSS, platform
   outputs, and any embedded `DESIGN.md` token blocks from it rather than
   hand-editing parallel copies.

## Bind Every Rule to Its Canonical Source

Follow the ownership boundaries in
[Design System Rules](design-system-rules.md#token-architecture-and-ownership):

- Keep **decision-changing guidance** inside `DESIGN.md`: semantic token names
  and when to use each role, exact component import paths, allowed variants,
  composition recipes, accessibility invariants, and imperative negative
  guardrails (for example: *"Import `<Button>` from `@ui/button`; never style a
  raw `<button>` with ad-hoc color utilities"*). Follow the color-reference rule
  in [Style Guide Foundations](styleguide-foundations.md#2-palettes-color-roles-and-contrast-matrices).
- **Link to canonical values and live states** rather than duplicating them:
  point to the CSS/DTCG file defining `--color-action` and `--color-on-action`,
  the component implementation, and the Storybook story or kitchen sink showing
  hover, focus, disabled, loading, and dark-mode states.
- **Prevent dual-source drift when embedding values:** If Stitch or another
  consumer requires literal token values inside `DESIGN.md`, either derive
  those blocks mechanically from the canonical token source (`export` / build
  script) or explicitly designate `DESIGN.md` as the single source that exports
  CSS/Tailwind/DTCG. Never maintain two hand-edited value lists.
- **Keep durable rationale in ADRs:** Link to accepted design-direction or
  communication ADRs maintained through `effective-product` rather than turning
  `DESIGN.md` into a decision log. Follow the refresh-preservation rule in
  [Style Guide Lifecycle](styleguide-lifecycle.md#audit-consolidate-and-improve-an-existing-guide).

## Discovery Without Violating Instruction Boundaries

Place `DESIGN.md` at the repository or app root without modifying `AGENTS.md`,
`CLAUDE.md`, or other persistent repository instruction files during ordinary
style-guide work. If the user explicitly asks to wire a persistent `DESIGN.md`
pointer into repository instructions, route that edit through
`effective-delivery`.

## Verify `DESIGN.md` Tooling

Alongside the route's link and live-surface verification, run the project's
pinned `designmd lint` (and `designmd diff` on updates) when using the Stitch
schema. Review automated schema, token-reference, and static contrast findings
together with browser checks — static token contrast cannot verify semantic
HTML, focus order, or real DOM layering.
