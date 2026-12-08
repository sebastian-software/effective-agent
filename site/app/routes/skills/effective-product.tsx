import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-product",
  name: "Effective Product",
  discipline: "Product",
  lead: "Decide what is worth building, and how it should work.",
  intro: "Start here when the open question is about the product: who it serves, which problem matters, what to build first, what to charge, or how the experience should behave. Effective Product helps gather the evidence and turn it into a decision a team can act on.",
  references: 44,
  coverage: [
    {
      title: "Discovery and research",
      body: "Research plans, interviews, Jobs to Be Done, service pilots, customer language, market sizing, dated competitive profiles, and opportunity assessment.",
    },
    {
      title: "Strategy and scope",
      body: "Product theses, outcomes, operating models, initial scope, roadmaps, quality bars, and release decisions.",
    },
    {
      title: "Application concepts",
      body: "Develop a new application concept and review it for conflicting requirements before planning implementation.",
    },
    {
      title: "Experience design",
      body: "Problem framing, mental models, objects, user flows, information architecture, prototypes, and responsible retention design.",
    },
    {
      title: "Pricing and naming",
      body: "Value metrics, packaging, trials, migrations, service pricing, and name shortlists with language and availability checks.",
    },
    {
      title: "Durable decisions",
      body: "Architecture Decision Records that preserve the options, evidence, tradeoffs, and conditions for revisiting a choice.",
    },
  ],
  workflow: [
    { title: "Frame the decision", body: "Identify the user, the outcome, and what evidence would change the answer." },
    { title: "Investigate and compare", body: "Gather or assess evidence, expose assumptions, and develop meaningfully different options." },
    { title: "Make the next step usable", body: "Define the chosen direction, unresolved questions, quality bar, and validation plan." },
  ],
  result: "A product direction with evidence, explicit tradeoffs, and a clear next decision.",
  prompts: [
    "We think enterprise teams want an audit log. Design the research that would tell us whether that is true, and what would falsify it.",
    "Turn these behavioral findings into an object model, key flows, and a prototype plan. Show me two structurally different directions.",
    "We charge per seat and customers are gaming it. Give me two or three value metrics with realistic billing scenarios and migration paths.",
  ],
  scope: (
    <>
      <p>Use this skill for research, product decisions, and experience modeling. It does not invent participants, quotes, demand, or willingness to pay. Browser implementation belongs to Effective Web; system design and code belong to Effective Engineering. Specialist legal, statistical, or regulated research questions still need appropriate expertise.</p>
    </>
  ),
  related: [
    { slug: "effective-web", name: "Effective Web", body: "Turn the experience direction into a working browser experience." },
    { slug: "effective-engineering", name: "Effective Engineering", body: "Design the systems and data contracts behind the product." },
    { slug: "effective-marketing", name: "Effective Marketing", body: "Take the supported product and pricing facts to market." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveProduct() {
  return <SkillPage skill={skill} />
}
