import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-image",
  name: "Effective Image",
  discipline: "Image",
  lead: "Photoreal workflows for image assets.",
  description: "Focused workflows for image assets. Natural business portraits with smoother clothing, clearer glasses, and consistent color.",
  summary: "Focused workflows for image assets.",
  intro: "Photo Editing changes existing photos while keeping them true to the original; Business Portrait Retouch is its preset for business shoots. Photo Generation directs new scenes and brand visuals so they read as real photographs instead of AI renders.",
  references: 4,
  coverageIntro: "Three routes, Photo Editing, Business Portrait Retouch, and Photo Generation, share one realism review.",
  coverage: [
    {
      title: "Clothing",
      body: "Smooth distracting sleeve, shoulder, and chest folds while keeping fabric, garment outlines, and necessary pose folds.",
    },
    {
      title: "Faces and glasses",
      body: "Reduce distracting glare, balance facial shadows, remove blemishes, and give a subtly fresher, fitter look while keeping real expressions, identity, and skin texture.",
    },
    {
      title: "Series finishing",
      body: "Apply a coherent approved color treatment with natural skin, gentle contrast, and quieter competing background highlights.",
    },
    {
      title: "Edits and composites",
      body: "Clean up photos, change backgrounds, and insert real products with short single-change edits that match light and perspective.",
    },
    {
      title: "New photoreal scenes",
      body: "Direct new scenes and brand visuals with a fixed series brief, concrete photographic language, and deliberate realism cues.",
    },
    {
      title: "Realism review",
      body: "Catch plastic skin, sterile light, perfect symmetry, and weightless objects; inspect identity and details against the source and report actual output dimensions.",
    },
  ],
  workflow: [
    { title: "Inspect and establish the look", body: "Use supplied originals and an existing brief. Show representative proposals when requested, then carry an approved look through the authorized series." },
    { title: "Start from the original", body: "Every version starts from the untouched original; an approved edit serves only as a color reference, so unrelated people and objects do not enter the scene." },
    { title: "Compare and deliver", body: "Review against each original and across the series. Save separate outputs, record prompts, and report the actual resolution." },
  ],
  result: "A welcoming professional portrait that keeps the character of the original shoot.",
  prompts: [
    "Show before/after proposals for my business shoot. Smooth the shirt folds and reduce glasses glare while keeping natural faces.",
    "Apply this approved warm look to the remaining portraits. Keep the poses and smiles, but soften tired-looking facial shadows.",
    "Redo this portrait from the original so it looks fresher. Keep the quiet sideways gaze and the approved colors.",
    "Create a warm travertine bathroom scene for our perfume bottle that looks like an actual photograph, not an AI render.",
  ],
  promptsIntro: false,
  scopeEyebrow: "Choose the right skill",
  scope: (
    <>
      <p>Use Photo Editing for changes to existing photos, Business Portrait Retouch for business portraits and photo-shoot series, and Photo Generation for new photoreal scenes and brand visuals. Illustration, stylized art, and visible body reshaping are not covered. Commercial copy and CDN administration belong outside this skill. Output dimensions depend on the available editing tool; private photographs are not included in the package.</p>
    </>
  ),
  related: [
    { slug: "effective-marketing", name: "Effective Marketing", body: "Choose commercial messaging and placement for the finished portraits." },
    { slug: "effective-web", name: "Effective Web", body: "Implement accessible pages that use the finished photos." },
  ],
  sourceIntro: false,
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveImage() {
  return <SkillPage skill={skill} />
}
