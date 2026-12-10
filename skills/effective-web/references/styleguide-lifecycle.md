# Style Guide Lifecycle

Use this module to choose the right living format, extract a guide from an
existing product, keep documentation synchronized with code, and audit or
consolidate a drifted style guide.

## Choose the Format by Product Maturity

Match the documentation architecture to the surface's real complexity. A style
guide fails when it is either a static archive disconnected from code or an
overbuilt design-system portal that outruns the product.

| Context | Recommended living setup | What to avoid |
| --- | --- | --- |
| Small website or early product | Semantic kitchen sink ([Reusable UI Fixtures](ui-quality-gates.md#reusable-ui-fixtures)) + canonical CSS token file + concise `DESIGN.md` or README-linked guide | Heavy multi-package token pipelines or static PDFs |
| Multi-surface web app or team product | Canonical token source (CSS custom properties or W3C DTCG JSON) + executable workshop (Storybook, Ladle, or Histoire with typed stories and MDX) + concise `DESIGN.md` entry point | Parallel Figma, Notion, and code docs edited independently |
| Multi-brand or monorepo platform | Shared semantic token contract + platform/theme exports + shared component catalog + app-local `DESIGN.md` scoped to each app's surface rules | One global 800-line file mixing brand primitives with single-app exceptions |

Treat the guide as maintained infrastructure alongside code, not as a one-time
launch deliverable.

## Create vs. Document (Brownfield)

### Greenfield: Pilot Before Scaling

When creating a style guide for a new site or product:

1. Confirm visual direction, register, and preservation boundaries first
   ([Design Planning Core](design-planning-core.md)).
2. Roll out the semantic token contract through a real product pilot before
   codifying system-wide rules
   ([Token architecture and ownership](design-system-rules.md#token-architecture-and-ownership)).
3. Document only tokens, components, and patterns that are actually implemented
   and verified in the browser. Mark unbuilt items explicitly as **proposed**
   so readers do not import nonexistent primitives.
4. Back documented primitives with existing stories, the real page, or a
   justified reusable fixture ([Reusable UI Fixtures](ui-quality-gates.md#reusable-ui-fixtures)).

### Brownfield: Run an Interface Inventory First

Visual authority is evidence, not a filename ([Design Planning Core](design-planning-core.md#use-existing-context)).
Never trust a brand PDF, wiki page, or `AGENTS.md` summary as the truth before
inspecting what actually ships.

1. **Inventory deterministically before interpreting.** Scan stylesheets, token
   files, Tailwind/CSS configs, component directories, icon sets, and routes
   with repository tooling ([Audit an inherited or agent-generated UI](storybook-component-testing.md#audit-an-inherited-or-agent-generated-ui)).
   Collect unique colors, font declarations, spacing steps, radii, shadows,
   buttons, form controls, navigation, and modal/overlay patterns.
2. **Inspect rendered surfaces across states.** Check live or built pages on
   desktop and mobile widths, light and dark themes, and interactive states
   (hover, focus, error, empty, loading) so hidden drift and CSS cascade
   overrides surface early.
3. **Keep approved rules, shipped behavior, and proposed changes distinct** so
   readers can tell accepted standards from current production UI and pending
   recommendations.
4. **Flag every discrepancy with its owner.** Name the conflicting files or
   rendered pages, show a concrete example, and state which team or artifact
   owns the resolution. Do not silently paper over conflicts by picking one
   value unannounced.

## Maintain and Prevent Drift

Style guides rot when updates rely on human memory instead of code coupling and
automated checks. Apply these operational habits:

### 1. Extend Canonical Ownership and Retirement Beyond Tokens

Token ownership, sync direction, co-change updates, versioning, deprecation,
and migration mappings live in
[Design System Rules](design-system-rules.md#token-architecture-and-ownership)
and [Agent-readable system contracts](design-system-rules.md#agent-readable-system-contracts).
Apply the same discipline to the remaining style-guide layers:

- **Brand assets and licenses:** link to the canonical asset directory or
  design-library owner rather than re-exporting undocumented copies.
- **Durable direction and voice rationale:** link to accepted ADRs in
  `effective-product` instead of restating them in the guide.
- **Documented page patterns and specimens:** retire and migrate obsolete
  patterns with the same deprecation and update-in-the-same-task discipline as
  tokens and components.

### 2. Enforce Deterministically Before Asking Readers to Remember

Prose rules are advisory; automated checks prevent drift under deadline
pressure:

- Add Stylelint, ESLint, or token-linter rules that flag raw hex/RGB values,
  undefined custom properties, or unapproved utility classes in component code.
- Keep component props strictly typed (union types over free-form strings) and
  type stories with `satisfies Meta` so prop drift breaks typecheck instead of
  silently rotting documentation.
- Run automated accessibility checks (contrast, names, ARIA) and visual
  regression checks against the living component catalog, supplemented by manual
  keyboard, zoom, and forced-colors checks.
- Where the project adopts the Google Labs Stitch `DESIGN.md` format, run its
  pinned CLI checks (`lint`, `diff`) in CI alongside browser verification
  ([DESIGN.md and Token Handoff](design-md.md)).

### 3. Handle Exceptions Without Growing an Append-Only Catalog

When an existing primitive gets a surface most of the way there, reuse it as-is
when the contract matches, keep genuine one-offs as documented local exceptions
([Agent-readable system contracts](design-system-rules.md#agent-readable-system-contracts)),
extend the shared primitive only when the variant fits without boolean-prop
soup, and promote local patterns only with evidence of cross-surface reuse
([Use Existing Context](design-planning-core.md#use-existing-context)).

### 4. Separate Extract from Normalize

Keep extraction and normalization in separate changes so system expansion and
local cleanup can be reviewed independently:

- **Extract (promote into the system):** Identify genuinely reused styling or
  behavior across consumers, extract one focused token or component primitive
  into the owning design system, migrate its consumers while preserving
  appearance, semantics, states, and APIs, and update the guide. Do not
  abstract one-off similarities into premature shared components.
- **Normalize (align code to the system):** Audit a target page or component
  against the existing style guide and replace hard-coded hex values, rogue
  spacing, mismatched radii, or off-scale font sizes with canonical tokens and
  primitives without redesigning the surface.

## Audit, Consolidate, and Improve an Existing Guide

When asked to review or improve an existing style guide, do not start by
polishing prose. First separate **schema drift** (outdated document fields,
retired paths, or legacy metadata that can be repaired mechanically) from
**truth drift** (code evolved past documented rules, which requires verifying
actual sources). Never claim a guide is stale solely from commit counts or file
age — recent UI commits are a trigger to inspect, not proof of a contradiction.

Run a structured **three-way triangulation**:

1. **Compare three artifacts side by side:**
   - What the style guide / `DESIGN.md` prescribes.
   - What tokens, stylesheets, and component code actually define and import.
   - What representative pages and stories actually render across viewports,
     themes, and interaction states.
2. **Match the remedy to the cause of each discrepancy:**

   | Cause | Signal | Remedy |
   | --- | --- | --- |
   | Stale documentation | Code moved intentionally; guide still cites old names, tokens, or screenshots | Update or delete the stale rule; tighten co-change checks |
   | Code drift | Implementation hard-coded raw values, forked a component, or bypassed tokens | File or execute migration back to canonical tokens/primitives and add lint guardrails |
   | Undocumented evolution | Teams invented a useful new pattern or state repeatedly across surfaces | Review for quality/a11y, then promote into the system or consolidate with an existing pattern |
   | System defect | Guide and code agree, but fail accessibility, responsive reflow, dark mode, or usability | Fix the underlying token/component contract and update both code and guide together |

3. **Consolidate before adding.** Group near-duplicate colors, spacing values,
   and component variants side by side (for example, nine shades of blue or four
   card paddings) and collapse them into the smallest closed semantic set that
   serves real roles. Record migration mappings and delete confirmed deprecated
   rules or retired sections completely instead of keeping them "just in case."
   During a routine refresh without removal scope, preserve active tokens,
   intentional waivers, and unrelated custom sections rather than silently
   dropping them.
4. **Test agent and human usability.** Trace a realistic task (such as building
   a new settings panel, article page, or form flow) using only the guide and
   its linked sources:
   - Can a reader pick the exact semantic tokens and component imports without
     inspecting unrelated screens or guessing hex codes?
   - Does the guide name concrete **anti-examples** (what not to build or
     combine) instead of vague adjectives ("clean," "elevated," "modern")?
   - Are non-happy-path states (focus, disabled, error, loading, empty, long
     text, dark mode, forced-colors) specified rather than left implicit?
   - Is the entry point concise enough to scan quickly without loading hundreds
     of lines of raw token dumps?

## Failure Modes to Reject

| Failure mode | Symptom | Remedy |
| --- | --- | --- |
| Static wiki / PDF graveyard | Guide lives outside the repo with no link to code or CI | Move guidance next to code/stories; link canonical sources; require co-change |
| Dual source of truth | Raw hex/px values hand-copied into Markdown, Figma, and CSS | Declare one canonical source; link or generate projections mechanically |
| Adjective-only prose | Rules say "crisp, generous, refined" without scales, pairings, or boundaries | Replace adjectives with semantic roles, concrete constraints, and anti-examples |
| Happy-path-only specimens | Only default light-mode desktop states shown with short placeholder text | Add real copy, narrow viewports, dark/forced-colors, keyboard focus, and error/loading states |
| Append-only bloat | New variants and tokens accumulate; old ones are never retired | Audit usage, consolidate duplicates, publish migration mappings, and remove dead entries |
| Filename fetishism | Missing `DESIGN.md` treated as greenfield instead of inspecting shipped UI | Derive visual authority from shipped code and rendered surfaces; keep `DESIGN.md` optional |
