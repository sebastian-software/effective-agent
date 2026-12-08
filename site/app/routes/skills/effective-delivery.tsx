import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-delivery",
  name: "Effective Delivery",
  discipline: "Delivery",
  lead: "Move the repository and the team forward.",
  intro: "Effective Delivery handles the work around code that already exists: finding the cause of a problem, improving a repository, reviewing changes, updating dependencies, keeping documentation accurate, and helping a team deliver. It connects the request to a verified handoff.",
  references: 49,
  coverage: [
    {
      title: "Audits and execution plans",
      body: "Root-cause investigation, repository audits, ranked findings, plan reviews, sequencing, and backlog reconciliation.",
    },
    {
      title: "Ports and migrations",
      body: "Behavior-preserving ports across languages or runtimes, migration contracts, parity checks, and execution plans.",
    },
    {
      title: "Pull requests and issue queues",
      body: "Risk-based reviews, provider access, CI recovery, delegated queue discovery, isolated implementation, and PR upkeep.",
    },
    {
      title: "Dependency maintenance",
      body: "Changelog research, compatible upgrade groups, adoption decisions, and focused upgrade PRs.",
    },
    {
      title: "Checks and documentation",
      body: "Discover and run repository quality gates, report skipped or failed checks honestly, and derive guides and references from the implementation.",
    },
    {
      title: "Team delivery",
      body: "Responsibilities, delegation, meetings, cognitive load, and reversible management interventions with clear ownership.",
    },
  ],
  workflow: [
    { title: "Establish the task", body: "Read repository conventions and the requested outcome, authority, and evidence already available." },
    { title: "Do the focused work", body: "Investigate or implement, preserve existing contracts, and keep each change reviewable." },
    { title: "Verify and hand off", body: "Run the relevant checks and report what passed, failed, was skipped, or remains unproven." },
  ],
  result: "A reviewable change or diagnosis, with the checks and remaining uncertainty clearly reported.",
  prompts: [
    "Why does this endpoint return stale data after a deploy? Read-only — trace it and tell me the best-supported cause, not a fix.",
    "Research our outdated dependencies, group the compatible ones, and prepare focused upgrade PRs with reviewer-grade bodies.",
    "Validate this branch. Tell me exactly which checks ran, which were skipped, and what that leaves unproven.",
  ],
  scope: (
    <>
      <p>Use this skill for existing repositories, changes, PRs, dependencies, documentation, and team responsibilities. New architecture, data models, and test design belong to Effective Engineering; browser implementation belongs to Effective Web. Review, implementation, publishing, and merging remain distinct actions governed by the task’s authorization.</p>
    </>
  ),
  related: [
    { slug: "effective-engineering", name: "Effective Engineering", body: "Supply language depth, architecture decisions, and focused test design." },
    { slug: "effective-web", name: "Effective Web", body: "Handle frontend implementation and browser verification." },
    { slug: "effective-writing", name: "Effective Writing", body: "Shape editorial prose, team messages, and locale typography." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveDelivery() {
  return <SkillPage skill={skill} />
}
