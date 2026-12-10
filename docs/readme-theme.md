# Maintaining the README

The root README is a short entry point: purpose, a compact skill overview, one
installation example, and links for users and contributors. The homepage owns
detailed use cases, positioning, and inventory counts; `docs/dalo.md` owns the
managed setup guide. Link to these owners instead of repeating their content.

Each skill page, `site/app/routes/skills/<skill>.tsx`, owns that discipline's
human-facing explanation: coverage, workflow, example prompts, scope, and
connections. The route holds the page's copy as data; the shared
`site/app/skills/SkillPage.tsx` template renders it, and
`site/public/skill.css` supplies the layout on top of the site's brand styles.
The site is built with [Ardo](https://github.com/sebastian-software/ardo): run
`npm ci --prefix site` once, then `npm run dev --prefix site` to preview and
`npm run build --prefix site` to write `site/build/client`. Keep homepage skill
links and structured data pointed at these pages. Ardo writes `sitemap.xml`
from the routes and dates each page by its route file's last commit, so a new
route needs no sitemap edit.

Skill READMEs are compact repository entry points: a short introduction, a link
to the skill's website page, installation, the agent interface, company links,
and licensing. Do not copy the detailed explanation back into them.
`skills/<skill>/SKILL.md` and its references remain the agent's instructions.
These files are independent of the website and still install on their own.

Edit `README.md.src`; `README.md` is committed output.
Sebastian-Theme supplies the company badge in
the existing badge row and a compact footer. Project content stays in this repo.

## Set up the contributor tool

Follow the one-time [contributor setup](contributor-checks.md#set-up-once-per-clone),
then run:

```sh
mise run readme:write
mise run readme:check
```

The CLI version belongs to this project in `mise.toml`; `mise.lock` records
release checksums for Linux, macOS, and Windows. README tasks require the
installed pin and never install a missing tool or fall back to a system binary.
This is contributor tooling; people using the project do not need mdtheme.

Edit prose and project badges in `README.md.src`. Keep one ordered pair of
`mdtheme:badges` markers. Do not copy the Sebastian badge or footer into the
source. Review and commit both source and generated output. CI runs the same
read-only check on every pull request and push to the default branch.

## Before pushing

The pre-push hook runs `mise run readme:check` when a push changes
`README.md.src`, `README.md`, or `mdtheme.yaml`. On a failure, run
`mise run readme:write`, review the output, and commit it yourself. The hook
never stages, commits, or pushes. See [contributor checks](contributor-checks.md)
for the hook setup.

## Update the tool or theme

Update the CLI version in `mise.toml`, then run:

```sh
mise lock --platform linux-arm64,linux-x64,macos-arm64,macos-x64,windows-x64
mise install --locked
mise run readme:write
mise run readme:check
```

Review the lockfile and output together. The theme is pinned separately in
`mdtheme.yaml`. Change its `ref` to a reviewed commit to update branding.
Branches and tags also work; `main` follows branding changes on every run.
Generation and checking need Git access to the theme repository even when the
CLI is already installed. Theme files are data; mdtheme does not execute them.

The [README ownership decision](adr/0006-compose-readme-with-mdtheme.md) records this contract.
