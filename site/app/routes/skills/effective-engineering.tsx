import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-engineering",
  name: "Effective Engineering",
  discipline: "Engineering",
  lead: "Design the system. Make its contracts hold.",
  intro: "Effective Engineering works on the software itself: architecture, APIs, data behavior, TypeScript, Rust, and the tests that protect them. It starts from the repository and the actual failure consequences, then makes the technical choice explicit enough for the next maintainer to understand.",
  references: 37,
  coverage: [
    {
      title: "Architecture and APIs",
      body: "System boundaries, quality attributes, operability, request and event contracts, compatibility, retries, and recovery.",
    },
    {
      title: "Data systems",
      body: "Ownership, invariants, transactions, consistency, replication, schema evolution, backfills, cutovers, and reconciliation.",
    },
    {
      title: "TypeScript depth",
      body: "Types, public module APIs, async behavior, typed errors, boundary validation, and compiler configuration.",
    },
    {
      title: "Rust depth",
      body: "Ownership, lifetimes, crate structure, public APIs, domain types, errors, async boundaries, and concurrency.",
    },
    {
      title: "Rust performance and safety",
      body: "Profiling, allocation, memory layout, binary size, unsafe code, FFI, SIMD, atomics, and written safety arguments.",
    },
    {
      title: "Tests and benchmarks",
      body: "Focused regression tests, invariants, failure paths, CLI contracts, flake diagnosis, and measurements that report their environment and variance.",
    },
  ],
  workflow: [
    { title: "Locate the contract", body: "Read the implementation and identify the invariant, boundary, or failure consequence that matters." },
    { title: "Choose and implement", body: "Compare the viable options and make the smallest change that satisfies the actual constraints." },
    { title: "Produce evidence", body: "Use focused tests or measurements that can distinguish the claimed improvement from the old behavior." },
  ],
  result: "Code and system boundaries with explicit behavior, failure contracts, and evidence.",
  prompts: [
    "Should this stay a modular monolith or split into services? Argue from our actual load, ownership, and failure consequences, not from a pattern.",
    "Review this crate's public API before 1.0. I care about lifetimes leaking internals and about panic paths I have not documented.",
    "This `as unknown as T` cast is holding a boundary together. Replace it with a narrowing that actually proves the type, or tell me why it cannot be done.",
  ],
  scope: (
    <>
      <p>This is the discipline for non-frontend architecture and code. Effective Web owns browser-facing TypeScript and frontend testing. Effective Delivery runs established repository checks, maintains PRs, updates dependencies, and writes technical documentation. Benchmark guidance does not claim to cover load, soak, or stress-test execution.</p>
    </>
  ),
  related: [
    { slug: "effective-delivery", name: "Effective Delivery", body: "Review the change, run repository checks, and prepare the handoff." },
    { slug: "effective-web", name: "Effective Web", body: "Build and verify the browser-facing part of the system." },
    { slug: "effective-product", name: "Effective Product", body: "Resolve the product decision and record durable technical rationale." },
  ],
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveEngineering() {
  return <SkillPage skill={skill} />
}
