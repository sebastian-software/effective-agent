# Danish

Support `da-DK`.

## Core conventions

- Preserve an established quote style. When none exists, use guillemets as
  outer quotes and curly single nested quotes: `»Eksempel ’i eksempel’«`, per
  the standard forms in Retskrivningsordbogen.
- Danish typography also commonly uses `„Eksempel“` or the CLDR `da` default
  `”Eksempel”`; follow a documented house style rather than defaulting to
  English-style `“Eksempel”`, which the cited Danish authorities do not
  present as a standard form.
- Put no space before `, . : ; ? !`.
- Place a comma or period relative to quotation marks according to the Danish
  sentence structure, not US mechanical-inside punctuation.
- Use a spaced dash for a parenthetical interruption and a hyphen for compounds
  or word-level joins.
- Use a real ellipsis for an omission in typographic prose and preserve spacing
  according to whether a whole word or part of a word is omitted.
- Keep numbers with adjacent units and symbols when a line break would separate
  one semantic value.

Do not turn Danish comma choice into a mechanical typography rewrite. Danish
comma systems and grammar require sentence analysis; preserve a coherent
existing style unless the user requests grammatical editing.

Use `da-DK` locale APIs for numbers, Danish kroner, dates, times, units, and
lists.
