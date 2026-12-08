# Field Guide implementation

The selected direction is Concept 02, **The Field Guide**. The website is
implemented in `site/`, with reusable identity assets and an OSS application
study in this directory.

## Identity and composition

Use cool gray paper, slate ink, pastel blue surfaces, and mid-blue actions.
The book-and-compass mark represents guidance and direction; it contains no
skill count. Product lockups use **Effective Agent** without an issuer
subtitle. Corporate attribution lives in the About copy and legal footer. On
the Sebastian Software OSS site, place this mark inside the product feature and
preserve the corporate masthead.

The hero illustration shows a contemporary technical workspace on a wide oak
desk: a laptop with code, a few slim field guides, an open notebook with a
checklist and wireframe, an architecture sketch, a phone, a pencil, and a mug.
The oak is the one warm element against the cool objects. The desk runs off both
edges; on wide screens a CSS mask fades it out behind the masthead copy, and
phones get a compact crop without a fade.

The collection is intentionally open-ended. No illustration assigns a named
volume to every current skill or depends on having exactly eight volumes.
Screen and paper details are decorative texture, not product instructions or
content visitors need to read. Primary content and current inventory stay in
HTML.

## Asset provenance

Generated with the built-in Imagegen tool in four steps: a new technical
scene that used the earlier book-collection artwork only as a composition
reference, then three targeted edits. Both shipped files are crops of the
step 4 result. The final asset is
[`field-guide-desk.png`](../../site/public/assets/illustrations/field-guide-desk.png),
a 1536 × 1024 PNG with alpha transparency.

- [Technical desk prompts](technical-desk-prompt.txt)

Generated fine print is illegible texture and does not need translation for the
surrounding interface to work.

The SVG product marks are native vector artwork derived from the chosen
book-and-compass concept. The Sebastian Software corporate marks remain
unchanged. See [asset documentation](../../site/public/assets/README.md) for variants,
font licensing, and repeatable favicon/social-preview rendering.

## Review surfaces

- [`site/app/routes/home.tsx`](../../site/app/routes/home.tsx): implemented homepage.
- [`index.html`](index.html): identity variants and an OSS feature application.
- All eight skill detail pages and the comparison page use the same product
  identity, typography, light/dark palettes, and simplified navigation.

The homepage follows a reference-work structure: a split masthead with the
promise and the tabbed installer (full set, one skill, DALO) beside the desk
illustration, a seal band with the model-tuning seals and collection facts, a
three-step walkthrough of one request through Effective Web, an index table of
the guides, a handoff example between Effective Marketing and Effective Web, a
Quality section, the install options with DALO first, and an ending that leads
to Sebastian Software and Sebastian Consulting. It uses the light
scheme only. Every page shares the company footer with the legal links.

The existing browser suite covers ten pages at seven widths in both color
schemes, including the keyboard-operated install tabs, copy commands, optional
instruction disclosure, and skill-detail navigation.

## Detail pages

Skill pages extend the editorial direction with numbered chapters, a margin
index, source-derived reference counts, an unboxed first-task panel, quotation
style examples, and a focused install section. Existing URLs, section anchors,
copy-button targets, instructions, and related-skill links are preserved. The
comparison page uses the same type, rules, and restrained surfaces; its pinned
source review remains dated July 23, 2026.
