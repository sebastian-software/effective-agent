# Style Guides and Design Systems

Use this route to create, extract, maintain, audit, or consolidate a style
guide, living pattern library, or `DESIGN.md` for a website, web application,
or multi-brand system.

A useful style guide is executable, tied to real sources, and changes decisions
that people and coding agents would otherwise get wrong. Do not build a static
document that duplicates token values or component code and drifts on the next
release.

## Workflow

1. **Choose the lifecycle mode before writing.** State which job applies:
   - **Create (greenfield):** Only after visual direction is settled. If
     direction is unresolved, use **Design Planning** through
     [Route by Intent](../SKILL.md#route-by-intent) first. Pick the smallest
     living format that fits the product's maturity instead of inventing a
     speculative system up front.
   - **Document (brownfield):** Treat code, tokens, components, and
     rendered surfaces as primary evidence — missing documentation does not make
     an existing product greenfield. Run an interface inventory before reading
     prose docs or brand PDFs, and distinguish approved rules, shipped behavior,
     and proposed changes.
   - **Maintain, extract, or normalize:** Update token rules, executable
     stories or fixtures, and guide prose in the same task as the
     implementation change; lift proven repeated patterns into the system
     (*extract*) or realign drifted screens onto existing tokens and primitives
     without redesigning (*normalize*). Preserve the canonical source and sync
     direction; never create a second source of truth.
   - **Audit and improve:** Triangulate three sources — the guide, the code and
     tokens, and the rendered UI across real states. Match each fix to the
     cause of the gap, then consolidate redundant variants and delete stale
     rules instead of appending more exceptions.
2. **Assign clear ownership before adding content.** Put each fact at its single
   owner and link rather than copying:
   - **Exact values, themes, and scales:** canonical CSS custom properties or
     W3C DTCG token source.
   - **Executable component states and specimens:** Storybook, pattern library,
     or a local semantic kitchen sink.
   - **Usage rules, pairings, anti-examples, and entry point:** the style guide
     or optional `DESIGN.md`.
   - **Interface labels, error wording, and microcopy:** **Interface Copy**
     through [Route by Intent](../SKILL.md#route-by-intent).
   - **Durable design direction, voice, and rationale:** ADRs via
     `effective-product`.
   - **Editorial house style and locale punctuation:** `effective-writing`.
   - **Brand positioning, messaging, and commercial copy:** `effective-marketing`.
   - **Repository instruction files (`AGENTS.md`, `CLAUDE.md`):** only when
     explicitly requested, via `effective-delivery`.
3. **Load only the reference modules the current mode needs** (below).
4. **Verify against live evidence.** Resolve links, verify contrast and token
   references, and trace at least one representative component or page pattern
   from its usage rule through its semantic tokens to rendered light, dark,
   narrow-viewport, and keyboard states.

## Rules

- Never copy raw token tables by hand into prose when a canonical token file
  exists; link to the owning source or derive embedded values mechanically.
- Document color pairs, real-copy typography specimens, layout roles, states,
  and failure cases — never isolated swatches, Lorem Ipsum, or happy-path-only
  previews.
- Apply [Agent-readable system contracts](design-system-rules.md#agent-readable-system-contracts)
  for vocabulary boundaries, synchronization, and append-only drift signals.

## References

Select by the primary decision of the current step; do not load every module by
default.

| Primary concern | Reference |
| --- | --- |
| Lifecycle workflows: format selection, brownfield interface inventory, maintenance, CI drift prevention, governance, and three-way audits | [Style Guide Lifecycle](styleguide-lifecycle.md) |
| Authoring decision-grade sections: palettes and contrast matrices, typography specimens, spacing/layout, shape/elevation, assets, components, and page patterns | [Style Guide Foundations](styleguide-foundations.md) |
| `DESIGN.md` format choice (plain Markdown vs. Google Labs Stitch spec), W3C DTCG projection, scoping, and CLI verification | [DESIGN.md and Token Handoff](design-md.md) |
| Token architecture, perceptual color derivation, WCAG/APCA contrast, theming, SVG rules, and agent-readable system contracts | [Design System Rules](design-system-rules.md) |

For deep domain execution — palette construction, typography mechanics, layout
grids, component accessibility, copy rules, or Storybook testing — switch
through [Route by Intent](../SKILL.md#route-by-intent) to the owning route.
