import { SkillPage, skillHandle, skillMeta, type Skill } from "../../skills/SkillPage"

const skill: Skill = {
  slug: "effective-video",
  name: "Effective Video",
  discipline: "Video",
  lead: "Product films rendered from code.",
  description: "Product films in code: Remotion picture, synthetic voiceover, original score, mix, and streaming delivery.",
  summary: "Product films in code: Remotion picture, synthetic voiceover, original score, mix, and streaming delivery.",
  intro: "Plan a promo, launch, or demo film on a musical bar grid, build the picture as Remotion scenes, add a license-checked synthetic voiceover and an original score, then mix, render, caption, and deliver it for streaming.",
  references: 5,
  coverageIntro: "Five routes carry a film from brief to published player: Film Plan, Remotion Picture, Voiceover, Score and Mix, and Delivery.",
  coverage: [
    {
      title: "Film plan",
      body: "Turn the brief into a beat sheet on a musical bar grid, with checkpoints before each expensive render.",
    },
    {
      title: "Remotion picture",
      body: "Build scenes and camera moves in code, choose between your own components and copied snapcn components, apply the brand theme, and check frames.",
    },
    {
      title: "Voiceover",
      body: "Use license-checked open text-to-speech such as Chatterbox or Kokoro, never clone a real person’s voice, keep takes seeded, and check pronunciation.",
    },
    {
      title: "Score and mix",
      body: "Write an original MIDI score rendered with licensed soundfonts, duck it under the voice, and master the mix to −16 LUFS.",
    },
    {
      title: "Delivery",
      body: "Keep video files out of Git, publish a click-to-play Bunny Stream embed, use YouTube for reach, and archive the originals.",
    },
    {
      title: "Captions and poster",
      body: "Ship captions and a poster frame with every published film so it reads without sound and before playback.",
    },
  ],
  workflow: [
    { title: "Plan on the bar grid", body: "Agree on the brief and length, then lay out beats on a musical bar grid so picture, voice, and score share one timeline." },
    { title: "Build picture and sound", body: "Render Remotion scenes, generate seeded voiceover takes, and compose an original score; check frames and pronunciation at each checkpoint." },
    { title: "Mix, render, and deliver", body: "Duck and master the mix, render the film, add captions and a poster, publish the streaming embed, and archive the originals outside Git." },
  ],
  result: "A finished product film you can reproduce from its source and replace one take at a time.",
  prompts: [
    "Make a 60-second product film for our homepage with an English voiceover and calm piano music.",
    "Rebuild the promo with snapcn components where they fit, but keep our product scenes.",
    "The voice says ‘Dahlo’ at 0:15 — fix that take without touching the rest.",
    "Publish the film on Bunny Stream with a click-to-play player and archive the originals.",
  ],
  promptsIntro: false,
  scopeEyebrow: "Choose the right skill",
  scope: (
    <>
      <p>Use Effective Video for promo, launch, and demo films rendered from code. Live-action shooting, editing camera footage, and ad buying are not covered. Messaging, copy, and positioning belong to Effective Marketing; the code that embeds the film in a site belongs to Effective Web. Voice and music tools must have licenses that allow your use; the package ships no rendered films.</p>
    </>
  ),
  related: [
    { slug: "effective-marketing", name: "Effective Marketing", body: "Set the message, positioning, and voiceover copy before the film is produced." },
    { slug: "effective-web", name: "Effective Web", body: "Embed the finished film in accessible, fast pages and handle in-page motion." },
  ],
  sourceIntro: false,
}

export const handle = skillHandle

export const meta = () => skillMeta(skill)

export default function EffectiveVideo() {
  return <SkillPage skill={skill} />
}
