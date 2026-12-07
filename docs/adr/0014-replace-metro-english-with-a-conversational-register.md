# ADR 0014: Replace Metro English With a Conversational Register

- Status: Accepted
- Date: 2026-12-08

## Context

`effective-writing` owns the default register for communication with
teammates: Slack messages, PR and issue comments, reviews, approvals, and async
updates. It was called Metro English, and its voice target described US
startup chat ("NYC/SF/Silicon Valley", "startup Slack energy").

The route already applied the same low-ceremony register in other languages,
for example in a German team thread. The name and the voice target hid that.
German teams got no guidance on forms of address, nominal style, English
technical terms, or softening particles. A request to "sound like we talk"
also had no limit: spoken language transcribed into chat reads as hesitant.

## Decision

1. Rename the route and its reference to Conversational Register. Keep "Metro
   English" and "metro-english" as aliases that select it, so existing
   workflows and agent instructions keep working.
2. Define one language-neutral voice target and add short English and German
   notes. Write in the destination channel's language; translate only when the
   destination uses another language.
3. Aim for chat that sounds spoken but is edited: no fillers, false starts,
   stacked hedges, or verbal tics.
4. Keep the scope and every safeguard unchanged: team communication only, the
   controlled-language handoff, review semantics owned by the domain workflow,
   and house style and channel formality first. Articles keep their own voice
   guidance.
5. Update the dependents in `effective-delivery`, `effective-marketing`, and the
   team-communication instruction pack, and bump the pack's version.

## Alternatives Considered

- **Keep the name and add a German section.** Rejected: the name would keep
  suggesting an English-only register.
- **One casual tone for all writing.** Rejected: customer notices, regulated
  text, and articles need their own registers, and a universal casual default
  would flatten them.

## Consequences

- German team communication gets concrete guidance and examples.
- Old names keep working through the aliases. Remove the aliases only after
  downstream agent stacks have switched to the new name.
- Eval names that contain `metro-english` stay unchanged for stable
  traceability.

## Review Triggers

- A third team language needs its own notes.
- Downstream instructions no longer use the old names.
