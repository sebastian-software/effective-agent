# Pattern Audit Method

Use this module for a pattern audit or a less-generated edit in any language.
It complements the locale pattern lessons with the families they do not
name, the false positives to leave alone, and the shape of an audit report.

## Additional Pattern Families

Treat these as diagnostic families, not automatic violations. Flag density,
repetition, and mismatch with the writer or channel.

### Promotional inflation and copula avoidance

Look for tourism-brochure adjectives and elaborate verb phrases that dodge a
plain statement:

- `nestled`, `vibrant`, `breathtaking`, `stunning`, `rich cultural heritage`,
  `renowned`, `must-visit`, `in the heart of`
- `serves as`, `stands as`, `boasts`, `features`, `offers`, `represents` where
  `is` or `has` states the same fact

Restate the supplied fact plainly. `Gallery 825 is LAAA's exhibition space`
beats `Gallery 825 serves as LAAA's exhibition space`. Keep an elaborate verb
only when it carries a real distinction the plain copula would lose.

### Watchlist vocabulary, filler, and hedging

Certain words cluster in generated prose far above their natural frequency:
`delve`, `tapestry`, `testament`, `pivotal`, `crucial`, `landscape` (abstract),
`interplay`, `intricate`, `foster`, `underscore`, `showcase`, `garner`,
`leverage`, `vibrant`, `enduring`. None of them is wrong alone; a pile of them
in one draft is a strong density signal.

Also compress ceremony that adds no meaning:

- filler frames: `in order to`, `due to the fact that`, `at this point in
  time`, `it is important to note that`, `has the ability to`
- stacked hedges: `could potentially possibly` — keep the one qualifier the
  evidence actually supports
- depth theater: `the real question is`, `at its core`, `fundamentally`, and
  announcement openers such as `let's dive in` — deliver the point instead of
  introducing it

These pattern families are not English-only. Watch for the same density
clusters in other languages — for example, stacked contrasts, depth theater,
promotional adjectives, and empty trailing analysis clauses in German (*Es geht
nicht um X, sondern um Y*; *wegweisend*, *nahtlos*, *ganzheitlich*, *im Kern*,
*dies unterstreicht*), French (*Il ne s’agit pas de X, mais de Y*;
*incontournable*, *robuste*, *fluide*, *au cœur de*, *cela souligne*), or
Spanish (*No se trata de X, sino de Y*; *clave*, *robusto*, *sin fisuras*, *en
última instancia*, *cabe destacar que*).

### False ranges and forced triads

Inspect `from X to Y` constructions where X and Y sit on no meaningful scale,
and lists of exactly three items in every paragraph. Both simulate
comprehensiveness. Replace a false range with the concrete items it gestures
at; let a list have the length its content earns.

### Terminology drift

Do not rotate among near-synonyms merely to avoid repetition. Repeating the
correct term is clearer than renaming the same actor, feature, or concept in
each paragraph.

Preserve deliberate distinctions. Before normalizing terms, check whether they
refer to different roles, states, or technical concepts.

### Scripted reveals and conclusions

Look for:

- a label and colon used to stage an ordinary claim as a reveal
- repeated question-and-answer pairs
- a final metaphor or aphorism that adds drama but changes no conclusion
- a recap ending that repeats what the reader just read

Use colons when they genuinely introduce a list, explanation, quotation, or
label. End on the last concrete consequence, earned implication, decision, or
next step; do not delete closure the reader still needs.

### Decorative structure

Inspect whether headings, bold emphasis, bullets, emoji, punctuation, and very
short sections express real hierarchy or merely decorate thin content. Avoid
bolding product or company names mid-paragraph after they have already appeared
in plain text.

Turn a list into prose when sequence, comparison, or scanning does not justify
it. Combine tiny sections when the headings interrupt the reading path. Apply
locale and house-style punctuation through the locale typography route; do not impose a
universal em-dash ban.

### Mechanical rhythm

Read for repeated sentence lengths, identical paragraph shapes, stacked
fragments, symmetrical lists, and the same rhetorical move in every section.
Vary structure only when it improves emphasis or restores the writer's natural
cadence. Random variation is not voice.

## Judge Clusters, Not Hits

Judge clusters, not isolated hits. One em dash, one `however`, one polished
paragraph, or one three-item list proves nothing; several families co-occurring
in the same short passage is what makes prose read as templated.

Do not flag on their own:

- perfect grammar, consistent style, or professional polish
- formal or academic vocabulary outside the specific watchlist words
- curly quotes, em dashes, or clean formatting — editors and CMS defaults
  produce all three, and locale or house style may require them
- a single short emphatic sentence, salutation, or sign-off
- unsourced claims; most human web writing is unsourced
- watched phrases inside quotations, titles, proper names, or text that
  discusses the phrase rather than uses it

Treat these as signals of a real writer and preserve them:

- specific, unusual, hard-to-fabricate detail
- mixed feelings, unresolved tension, and defensible editorial choices
- era-bound slang, in-jokes, and dated references
- genuine asides, parentheticals, and self-corrections
- alternating short and long sentences rather than an even mid-length cadence

Punctuation-level rules — dash style and frequency, quotation-mark shape,
heading capitalization — belong to the locale typography route and the project's house
style. Flag their density as one cluster signal when it coincides with other
families; do not impose a universal ban that a locale or style guide
contradicts.

## Report an Audit People Can Act On

Group repeated instances of one pattern instead of producing a line-by-line
style lint. Order findings by reader impact.

For each finding, include:

1. **Pattern:** a short descriptive name
2. **Evidence:** the smallest representative quotation
3. **Effect:** what becomes vague, inflated, repetitive, or hard to trust
4. **Direction:** the smallest useful correction

End with a bounded conclusion such as `formulaic in several transitions` or
`mostly specific, with one repeated contrast pattern`. Do not collapse the
report into a binary slop label.

## Source Note

The audit-without-authorship distinction and several pattern families were
distilled from Peter Yang's
[No AI Slop](https://github.com/petergyang/no-ai-slop) (MIT). The promotional,
watchlist-vocabulary, false-range, and false-positive guidance, and the chat-artifact
checks in [Adaptation and Publication Checks](adaptation-and-publication-checks.md),
were distilled from [Humanizer](https://github.com/blader/humanizer) (MIT),
which itself builds on
[Wikipedia's Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
maintained by WikiProject AI Cleanup. This reference adapts those ideas to this
collection's evidence rules, channel ownership, progressive disclosure, and
voice-preservation approach; it is not a vendored snapshot, and it deliberately
does not adopt source rules that a locale or house style owns, such as a
universal em-dash ban, straight-quote requirement, or heading-case rule.
