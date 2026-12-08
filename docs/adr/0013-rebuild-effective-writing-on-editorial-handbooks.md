# ADR 0013: Rebuild Effective Writing on Two Locale Handbooks

- Status: Accepted
- Date: 2026-12-07

## Context

`effective-writing` grew out of the consolidation in
[ADR 0004](0004-effective-disciplines.md). Its article guidance came from
several former skills: structure and story, prose revision, human voice
editing, persuasive nonfiction, technical subject matter, and a set of
publication-specific editorial notes. Each part was useful, but the parts
were written at different depths, used no shared evidence model, and treated
German and English as typography variants of one craft.

Two new editorial handbooks were written for German (`de-DE`) and American
English (`en-US`) nonfiction. Each one contains a compact standard and a
knowledge base of numbered lessons. Each lesson pairs a principle and method
with a flawed draft, a stronger revision, the reason it works, and a
guardrail. Both handbooks share one priority order: truth and evidence first,
then the brief and the insight, then craft. They also separate claims that are
only supplied from claims that were checked. Worked text workshops with
evidence packets show where fluent prose changes a proposition.

The handbooks were delivered as a standalone package for a generic skills host.
That package expected about 200 single-lesson files, a Python context
assembler, a JSON catalog, and fixed status vocabularies. Those files were not
in the delivered package, and the design does not match the discipline pattern
in [Authoring First-Party Agent Guidance](../authoring-skills.md).

## Decision

1. Rebuild the article-level guidance of `effective-writing` from the two
   handbooks instead of merging them into the old references. Remove the old
   article routes and references in the same change.
2. Keep the Metro English and Locale Typography routes unchanged. Team
   communication and mechanical typography are separate jobs, and other skills
   and the team-communication instruction pack depend on them.
3. Route by output locale, not by conversation or source language. Only
   `de-DE` and `en-US` have editorial craft modules. Other locales keep
   typography support through the Locale Typography route.
4. Distill the handbooks into the discipline pattern. `SKILL.md` keeps the
   standalone evidence safeguards and the locale rule. Intent routes select
   chapter-sized modules per locale. One evidence-and-review module owns the
   claim ledger, release criteria, and rubric.
5. Write all guidance in US English, as [ADR 0011](0011-use-us-english-for-project-content.md)
   requires. German lessons keep their German example texts verbatim because
   the examples only work in German; the explanation around them is
   translated.
6. Do not ship the context assembler, the catalog, the bibliographies, or the
   PDFs. Route tables replace the assembler. Status labels such as `BLOCKED`
   and the weighted rubric remain available when a user asks for an audit, not
   as a mandatory output format.
7. Restore valuable old guidance that the handbooks do not cover in separate,
   reviewable commits after the rebuild.

## Alternatives Considered

- **Merge the handbooks into the old references.** Rejected: it would keep two
  overlapping owners for the same rules and hide which guidance is new.
- **Ship the handbook package as delivered.** Rejected: its referenced files
  were missing, its German instructions conflict with the project language
  policy, and its fixed workflow machinery conflicts with the authoring
  guidance.
- **One shared craft module with paired German and English examples.**
  Rejected for now: the handbooks teach different locale-specific problems,
  such as German nominal style and sentence brackets or American house
  style, and merging them would lose examples.

## Consequences

- Article work gains an explicit evidence model, locale-specific craft
  lessons, and worked examples that double as review scenarios.
- German and English craft guidance can duplicate a principle when each locale
  needs its own realization. A rule that applies to both locales has one owner.
- Article routes load more context than before. Each route stays within the
  direct-reference budget by naming the modules for one task.
- Requests in locales other than `de-DE` and `en-US` get no locale craft
  module. The agent says so instead of applying another locale's conventions.

## Review Triggers

- A third editorial locale is requested often enough to justify its own
  modules.
- Review scenarios show that a route loads modules it does not need, or misses
  guidance that the removed references used to provide.
- The two handbooks receive a new edition.
