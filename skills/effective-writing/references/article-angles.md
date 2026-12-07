# Article Angles

Use this module when a blog post, column, or technical article needs a sharper
angle, a better title, or more room for the author's judgment, and when one
set of notes could become several different pieces. The examples are invented
illustrations, not facts for an article.

## Match the Material to a Move

| What you have in hand | What to look for |
| --- | --- |
| A decision the author can defend, including a choice to stop | Which observation made the other option untenable? How much of the verdict depends on this team's circumstances? |
| Something that behaved differently from the prediction | Let the reader try the plausible explanation before introducing the detail that changes it. |
| A feature whose value depends on the reader's environment | A revealing change of conditions, a fallback, or a model with enough limits to guide a decision. |
| A small interface change, physical interaction, or visual artifact | Follow a hand, a glance, or a window. What did the reader just see that a feature name would leave out? |
| Something shipped that existing users must understand | Put the consequence for a returning user early. A rejected design or a removed feature may explain the release better than the longest feature list. |
| A recommendation between credible options | Who would reasonably choose differently? Which part did the writer use, and which is still a promise? |
| Several independent finds worth a reader's time | Keep the recognition of a recurring series. Give each item its own reason to click, including a reservation where useful. |
| A number the reader understands on paper but misjudges | Keep the quantity fixed and change what the reader measures it against. |

Moves that transfer across these situations:

- Let the reader decide before giving them the vocabulary, and let them
  predict an output before showing it.
- Answer an existing customer's first question first.
- Report the spread between runs and the decision it drove, and keep test
  conditions next to the result.
- Keep the author's own experience separate from other people's reports.
- In German, choose modal verbs by who knows what: *soll* reports someone
  else's claim, *will … haben* reports an unverified self-description.

## Choose a Reading Path

- **Explanation:** question or confusion → necessary context → mechanism →
  example → implication
- **Argument:** consequential claim → evidence → reasoning → strongest fair
  objection → qualified conclusion
- **Problem and response:** recognizable situation → cost or tension → causes
  → available choices → recommended response
- **Case study:** prior state → constraint → decision → work → measured result
  → limits and transferable lesson
- **Personal essay:** specific experience → tension or surprise → reflection →
  widened meaning without pretending one experience is universal
- **How-to:** desired result → prerequisites → ordered actions → checks and
  failure recovery → next level

## One Set of Notes, Four Possible Articles

Suppose the author supplies these notes: *Our importer used to wait until the
end of the file to report a duplicate. Yesterday it read all 80,000 rows to
tell me row 12 repeated row 4. I wanted my afternoon back. In the new preview,
it stops at the first duplicate and prints both row numbers. The old mode still
collects every error for overnight jobs.* The headlines and excerpts below
are original illustrations based on these fictional notes.

| Editorial choice | Possible title | What the reader is owed |
| --- | --- | --- |
| Explain the symptom | Why did the importer read 80,000 rows to report an error on row 12? | Walk one duplicate through detection and reporting. A reader should be able to predict the next run. |
| Tell the author's story | I wanted my afternoon back | Introduce the import immediately. Show how one irritating wait changed the author's opinion about a reasonable design. |
| Help someone choose | When should an import stop at the first error? | Give both users a seat at the table. A developer correcting a file at a desk and an unattended overnight job have different costs. |
| Announce a release | Import previews now stop at the first duplicate | Show the two row numbers the user needs and explain what happens to an existing batch job. |

The difference reaches beyond the headline. A personal opening can spend its
first breath on the absurdity: “Row 12 repeated row 4. The importer read the
remaining 79,988 rows before it broke the news to me.” A release can spend
those words on the reader's next action: “Run the file in preview mode. At
the first duplicate, the importer prints the two row numbers and stops.”
A comparative piece might open with the overnight operator: “If I'm going
to leave a job running overnight, I'd like the whole list of errors in the
morning.” That last line is a hypothetical user's reasoning. Attribute it
to a real person only if they actually said it.

The personal essay could end with the author's new appreciation for the old
mode. The release note could end as soon as a returning user knows how to keep
getting the full report. A tutorial could end with a tiny file the reader can
try. Each ending finishes a different job.

## One German Example in Three Registers

Suppose the author's build log shows that a cache cuts a repeat build from
nine minutes to two. The cache lives on the runner. The author's first build
on a fresh runner still took nine minutes.

- **Release news.** „Der zweite Build dauert bei uns jetzt zwei Minuten. Beim
  ersten bleibt es bei neun.“ *Bei uns* gives the measurement an owner.
- **Practical review.** „Wer für jeden Build einen frischen Runner startet,
  kann sich diesen Cache sparen.“ The reader can tell immediately whether the
  article applies to their setup.
- **Signed column.** „Sieben Minuten gespart, hieß es. Mein erster Build
  wusste davon offenbar nichts.“ This opening needs the author's own run and
  a real claim to push back on. The next line owes the reader the distinction
  between a cold cache and a warm one.

## Carry a Choice Into the Prose

**Title and lead.** A reader seeing the headline in a feed has little context.
A blunt product name can work for a familiar device. A pun can work for an
unfamiliar one when the subtitle or opening names the subject. A question
works when the reader can imagine at least two answers and the body settles
something. Check the title against the finished piece: what would someone
reasonably click expecting to learn?

**Pace and emphasis.** Give the hard part space. Two sentences might cover the
release and ten paragraphs the decision behind it. A review can pause over a
small annoyance if it explains the verdict. A digest can keep a delightful
find to one line. Spend the reader's attention where it changes what they see.

**Combining approaches.** An engineering case study can open with the operator's
complaint, use a demonstration to explain the cause, and close with a bounded
recommendation. Use another approach where the material calls for it. The
existing publication voice and the author's account have precedence. Familiar
phrasing can stay when it does the work this piece needs.
