[← Effective Agent](../../README.md)

# Effective Writing

**Make the thinking clear. Keep the voice yours.**

Effective Writing turns supplied ideas and evidence into prose a particular
reader can use. It works on articles and technical concepts in German and
American English, on team messages, and down to the punctuation a locale
expects. Structure,
facts, qualifications, and the author’s voice stay connected through the edit,
and a claim the material only asserts is never passed off as checked.

**[Explore Effective Writing →](https://effective-agent.dev/skills/effective-writing/)**

The website covers use cases, capabilities, example prompts, and how this skill
connects with the other disciplines.

## Install

```sh
npx skills add sebastian-software/effective-agent --skill effective-writing
```

For pinned selections and multiple agent targets, follow the
[DALO setup guide](../../docs/dalo.md):

```sh
dalo init
dalo target link codex
dalo source add-catalog sebastian https://github.com/sebastian-software/effective-agent.git
dalo source select sebastian effective-writing
dalo approve skill sebastian:effective-writing
dalo sync
```

## Agent Instructions

[SKILL.md](SKILL.md) contains the workflow, routing rules, and links to the
focused references loaded by the agent. For former skill names, see the
[migration guide](../../MIGRATION.md).

Maintained by [Sebastian Software](https://oss.sebastian-software.com/).
We also help teams [design, modernize, and ship software](https://sebastian-consulting.com/en).

## License

MIT OR Apache-2.0 — see the collection [LICENSE-MIT](../../LICENSE-MIT) and [LICENSE-APACHE](../../LICENSE-APACHE).
