# DESIGN.md

A website style guide describes the visual language, components, page patterns,
and how people use and maintain them. A project can put a small guide directly
in `DESIGN.md` or use the file as a concise entry point to a larger guide and its
implementation.

## Choose a Format

- Use plain Markdown for a project convention intended for people and agents
  that read repository files. Preserve the project's established location and
  scope. In a monorepo, keep app-specific guidance with the app it describes.
  If agents need help finding the file, link to it from the applicable repository
  instructions. [AGENTS.md](https://agents.md/)
- Use the Stitch format when a workflow needs a compatible import, linter, or
  export. As of December 2026, Google Labs labels the specification alpha.
  YAML in frontmatter or interleaved blocks supplies the precise token values.
  Markdown explains their rationale and usage. Match the schema and section
  conventions supported by the consuming tool. [Google Labs DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- When a team already uses DTCG JSON for token exchange, keep its existing
  ownership. Use it as the source for any compatible export or projection the
  workflow needs. [Design Tokens Format Module](https://www.designtokens.org/TR/2025.10/format/)

## Give Each Rule a Source

Keep the scope, naming conventions, and decisions that agents need to apply in
`DESIGN.md`. Link to the approved values, assets, component behavior, and
representative pages where they are maintained. For example, link to the CSS
file defining `--color-action` and `--color-on-action`, explain when the primary
action is appropriate, and point to the button story for its focus and loading
states.

If a tool requires embedded values and the project already owns those values
elsewhere, derive the embedded values from that source or make the mapping
explicit. If values or rules disagree, identify which artifact represents
current behavior and which decision is approved or pending before updating
either. Follow the ownership guidance in [Design System Rules](design-system-rules.md).

## Verify the Handoff

Resolve the links and trace one representative component from a usage rule
through its tokens to the rendered states. For Stitch compatibility, use the
project's configured `designmd lint DESIGN.md` command where available. Review
schema, token reference, and static contrast findings alongside the browser
checks relevant to the site. [Google Labs CLI reference](https://github.com/google-labs-code/design.md#lint)
