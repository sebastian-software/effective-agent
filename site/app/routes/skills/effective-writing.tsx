import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-writing",
  name: "Effective Writing",
  discipline: "Writing",
  lead: "Make the thinking clear. Keep the voice yours.",
  intro: "Effective Writing turns supplied ideas and evidence into prose a particular reader can use. It works at article length in German and American English, at team-message length, and down to the punctuation a locale expects. Structure, facts, qualifications, and the author’s voice stay connected through the edit.",
  references: 57,
  coverage: [
    {
      title: "Editorial articles in two languages",
      body: "News, explainers, analysis, features, opinion, and service pieces, with separate craft lessons and worked examples for German and American English.",
    },
    {
      title: "Evidence and review",
      body: "Claim ledgers, supplied versus checked facts, release criteria, critiques, and an editorial score only after the facts hold.",
    },
    {
      title: "Structure and argument",
      body: "Angles, leads, headlines, narrative scenes, mechanisms and counterarguments, Minto pyramids, and logic audits.",
    },
    {
      title: "Prose and revision",
      body: "Clarity, verbs, syntax, rhythm, line editing, and structural revisions that preserve the author’s meaning.",
    },
    {
      title: "Human voice",
      body: "Evidence-based audits of formulaic or AI-sounding patterns, with the smallest useful edits and no authorship guesses.",
    },
    {
      title: "Signed and technical pieces",
      body: "Essays, columns, thought leadership, engineering blog posts, editorial case studies, and adaptation between languages, with the author’s own voice intact.",
    },
    {
      title: "Team communication",
      body: "Slack updates, issues, PR comments, and reviews in a relaxed conversational register, in English, German, or the team’s own language.",
    },
    {
      title: "Locale typography",
      body: "Quotation marks, spacing, dashes, numbers, dates, and hyphenation for thirteen European languages in prose, UI strings, and print.",
    },
  ],
  workflow: [
    { title: "Find the point", body: "Identify the reader’s question, the output language, the source material, and the voice to preserve." },
    { title: "Shape and write", body: "Build a coherent argument, then work through structure, evidence, rhythm, and precise language." },
    { title: "Review against the source", body: "Check claims, qualifications, terminology, and locale conventions before calling the draft finished." },
  ],
  result: "A clear piece of factual writing that preserves the evidence and the intended voice.",
  prompts: [
    "Turn these workshop notes into a 1,500-word article for product leaders. Make a clear argument, preserve my direct voice, and flag any proof we still need.",
    "Audit this draft for formulaic or AI-sounding patterns. Quote the evidence and suggest the smallest useful fix, but do not rewrite it or guess who wrote it.",
    "Rewrite this German status note as a Slack update that sounds like a teammate wrote it, not a press release.",
  ],
  scope: (
    <>
      <p>Use this skill for factual editorial prose, revision, team messages, and locale typography. Commercial-choice copy and channel strategy belong to Effective Marketing; implementation-derived technical documentation belongs to Effective Delivery. The skill does not invent experience, quotations, citations, or outcomes, and a pattern audit cannot establish who wrote a text.</p>
    </>
  ),
  related: [
    { slug: "effective-marketing", name: "Effective Marketing", body: "Handle commercial copy, positioning, social content, and consultant profiles." },
    { slug: "effective-delivery", name: "Effective Delivery", body: "Verify technical facts and maintain task guides, API references, and migration notes." },
    { slug: "effective-web", name: "Effective Web", body: "Implement interface copy, accessible page structure, and localization behavior." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveWriting() {
  return <SkillPage skill={skill} />
}
