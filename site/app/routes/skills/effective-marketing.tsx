import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-marketing",
  name: "Effective Marketing",
  discipline: "Marketing",
  lead: "Turn real value into a reason to choose you.",
  intro: "Effective Marketing helps explain a supported capability to the right audience, reach that audience, and learn from the response. It connects positioning, proof, commercial copy, distribution, conversion, and sales without letting a persuasive story outrun the evidence.",
  references: 81,
  coverage: [
    {
      title: "Positioning and proof",
      body: "Segmentation, alternatives, categories, differentiation, message hierarchies, objections, and claim-to-proof checks.",
    },
    {
      title: "Copy and conversion",
      body: "Homepages, landing and pricing pages, comparison and alternatives pages, content refreshes, campaigns, sales and email copy, funnel diagnosis, and experiment decisions.",
    },
    {
      title: "Content strategy",
      body: "Audience questions, search intent, topic clusters, channel selection, production priorities, and content maintenance.",
    },
    {
      id: "seo-geo",
      title: "SEO and AI search visibility",
      body: <>{"Search opportunities, comparison and decision-page briefs, consistent product facts, AI answer corrections, citations, and business outcomes. "}<a href="../effective-web/index.html#seo-search">Effective Web handles technical diagnosis and verification.</a></>,
    },
    {
      title: "Launch and learning",
      body: "Readiness conditions, sales enablement, growth options, rollout guardrails, win/loss reviews, and adoption analysis.",
    },
    {
      title: "Service growth and sales",
      body: "Service offers, bottleneck diagnosis, prospect research, outbound plans, qualification, consultation, objections, and useful follow-up.",
    },
    {
      title: "Paid campaigns and CRM",
      body: "Lead campaigns, retargeting, spend-to-sale measurement, pipeline definitions, saved views, and idempotent automations.",
    },
    {
      title: "Social and professional presence",
      body: "Platform-native content, LinkedIn posts and social selling, consultant profiles, evidence interviews, voice, and market adaptation.",
    },
  ],
  workflow: [
    { title: "Establish what is true", body: "Identify the audience, the offer, available customer evidence, and the claims it can support." },
    { title: "Make the market choice", body: "Choose the position, message, channel, or experiment and produce the material it needs." },
    { title: "Define the feedback", body: "Name the signals that would change the decision and keep publication or spending authority explicit." },
  ],
  result: "A market-facing decision, message, or campaign grounded in what the product or service can prove.",
  prompts: [
    "Prioritize SEO and AI search opportunities for our site. Brief useful decision pages, identify technical dependencies, and separate citations from qualified leads.",
    "Signup drops 60% between the plan page and checkout. Diagnose it before proposing a test, and tell me if this is even an A/B test question.",
    "We are a three-person IT service firm with enough inquiries but few sales. Find the bottleneck from inquiry to delivery and give me next week's plan.",
  ],
  scope: (
    <>
      <p>Use this skill for commercial communication and go-to-market decisions. Product research, pricing, and naming belong to Effective Product; editorial articles belong to Effective Writing; browser implementation belongs to Effective Web. The skill does not invent testimonials, results, or differentiation. Drafts do not authorize outreach, publishing, spending, or account changes.</p>
    </>
  ),
  related: [
    { slug: "effective-product", name: "Effective Product", body: "Gather customer evidence and settle product, pricing, or naming decisions." },
    { slug: "effective-web", name: "Effective Web", body: "Implement pages and experiments; diagnose technical SEO and verify crawler access and indexability." },
    { slug: "effective-writing", name: "Effective Writing", body: "Develop articles, newsletters, and editorial case studies from verified material." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveMarketing() {
  return <SkillPage skill={skill} />
}
