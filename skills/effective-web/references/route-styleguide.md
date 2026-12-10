# Website Style Guides

Use this route to plan, write, or review the style guide for a marketing,
company, or editorial website. A useful guide explains how to compose a new
page from the system and shows how it behaves with real content.

For an existing site, compare the brand guidance, tokens, component examples,
and rendered pages. Distinguish approved rules, current behavior, and proposed
changes. Flag discrepancies with a concrete example and the source that owns
the decision. For a new site with unresolved visual direction, use
[Design Planning](route-design-planning.md). If the site has a `DESIGN.md` or
the task calls for one, read [DESIGN.md](design-md.md).

## Style Guide Checklist

- [ ] **Scope and visual priorities.** Name the sites, themes, and page types
  covered. Give principles that change decisions, such as how a long article
  prioritizes reading and how a landing page emphasizes its primary action.
- [ ] **Color roles.** Document the brand palette and semantic roles for text,
  surfaces, borders, links, actions, focus, and status. Show allowed foreground
  and background pairs in each supported theme, including interaction states.
  Use the existing [Design System Rules](design-system-rules.md) for contrast
  and token ownership.
- [ ] **Typography.** Show heading, body, link, list, and caption styles with
  real copy. Record family, weight, size, line height, and measure. For web
  fonts, include the fallback, loading strategy, and license source.
  [Typography](route-typography.md)
- [ ] **Spacing and layout.** Show which scale steps space related elements,
  groups, and sections. Document container widths, gutters, grids, and where
  content or navigation changes layout. Include narrow-screen examples.
  [Layout and Spacing](route-layout.md)
- [ ] **Shape and depth.** Define the reusable borders, radii, and elevation.
  Where sticky UI and overlays coexist, show their stacking relationship.
- [ ] **Brand assets and imagery.** Link logo variants and rules for size,
  clear space, and backgrounds. Specify icon sizing and labeling, image
  selection, crop and focal point, accessible alternatives, and asset rights
  where they affect usage.
- [ ] **Components and states.** For the parts the site uses, such as navigation,
  footer, links, buttons, cards, and form fields, show when to use each variant
  and what happens on hover, focus, and activation. Cover disabled, loading,
  error, and success states where users can reach them. Link executable
  examples when available. [GOV.UK Components](https://design-system.service.gov.uk/components/)
- [ ] **Page patterns and editorial rules.** Show representative compositions,
  such as a homepage, article, contact form, and 404 page. Include realistic
  labels, tone, validation and confirmation copy, and CMS cases such as a long
  headline or missing image. [GOV.UK Patterns](https://design-system.service.gov.uk/patterns/)
- [ ] **Accessibility and resilience.** Record the project's accessibility
  target and how to verify it. Use WCAG 2.2 AA as a technical baseline when the
  project has no stated target. Show high-risk examples such as keyboard focus
  near sticky UI, touch targets, text enlargement and reflow, and status cues
  beyond color. Check representative journeys in the browser when a running
  site is available. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) ·
  [Accessibility and HTML](route-accessibility.md)
- [ ] **Handoff and maintenance.** Link to the owning tokens, components, and
  examples. For a shared guide, name where changes are reviewed and explain
  how the guide stays current when those sources change.

Add motion and its reduced-motion behavior, forced-color behavior, captions and
media controls, additional locales and text directions, or print examples where
the site uses or supports them. A small site can cover its essentials with a
type specimen, a color-role table, and a few representative pages and states.
