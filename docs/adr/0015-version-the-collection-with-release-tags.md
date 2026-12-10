# ADR 0015: Version the Collection with Release Tags

- Status: Accepted
- Date: 2026-12-10

## Context

The repository has no tags or releases. Every install channel resolves to a
commit:

- `npx skills add sebastian-software/effective-agent` installs the default
  branch and records the commit in `skills-lock.json`.
- DALO pins each catalog selection to a commit, and
  `dalo source refresh --advance` moves it to the latest commit (as of DALO
  1.13, December 2026).

A commit pin is reproducible, but it carries no meaning. Nothing tells a
user whether moving from one pin to the next is a wording fix or a breaking
change. The consolidation into disciplines renamed and removed skills, so
[MIGRATION.md](../../MIGRATION.md) now carries upgrade notes that no version
number points to. The instruction packs already declare their own semantic
versions in their headers ([ADR 0005](0005-first-party-instruction-packs.md)),
while the skills do not.

As of December 2026, the install tools can pin a tag or install from a
package:

- The skills CLI installs a release tag with
  `npx skills add owner/repo@v1.2.3 --skill <name>`. `skills sync` also reads
  skills from installed npm packages.
- pnpm 12.11 links agent skills from dependencies into agent directories such
  as `.claude/skills`, after the user approves the package with `pnpm approve`.
  The repository's `skills/<name>/SKILL.md` layout already matches what pnpm
  discovers.

## Decision

1. The collection has one version, following Semantic Versioning, published
   as a Git tag `vX.Y.Z` with a GitHub release. Skills are not versioned one
   by one, because they are released, reviewed, and cross-routed together.
2. A version reflects what an installed agent receives, meaning changes under
   `skills/` and `instructions/`:
   - **Major:** a skill or instruction pack is removed, renamed, or merged, or
     an outcome moves to another skill's routing boundary. Every major release
     has a matching section in `MIGRATION.md`.
   - **Minor:** a new skill, route, reference, or instruction pack, or guidance
     that changes what an agent decides or does.
   - **Patch:** corrections, clarifications, and wording that leave behavior
     unchanged.
   Changes that only touch the site, CI, validators, or contributor docs do not
   cause a release.
3. Instruction packs keep their own header versions, because DALO binds pack
   activation to them. Release notes list each pack version that changed.
4. Release Please cuts releases, as in the organization's other repositories,
   with the `simple` release type: it maintains `CHANGELOG.md` and
   `version.txt`, tags `vX.Y.Z`, and creates the GitHub release. It builds and
   publishes no package. A human reviews and merges the release pull request,
   including the proposed bump. The Conventional Commit type of each change
   sets the bump:
   - `feat` for a new skill, route, reference, or pack, or for guidance that
     changes behavior: minor.
   - `fix`, `docs`, and `refactor` for corrections, clarifications, and
     restructuring: patch.
   - `!` or a `BREAKING CHANGE` footer for removals, renames, and merges:
     major.
   - `chore`, `ci`, `test`, `build`, `style`, and `perf` stay out of the
     release notes and never start a release on their own.
   Commits that only touch `.github/`, `design/`, `docs/`, `scripts/`, or
   `site/` are excluded, whatever their type.
5. Once the first release exists, install documentation shows the tagged form
   as the way to pin a version, for example
   `npx skills add sebastian-software/effective-agent@v1.0.0 --skill effective-web`.
6. The first release is `v1.0.0`, Release Please's default initial version.
   The disciplines and the migration path from earlier slugs are already
   stable enough to promise compatibility. History before the Release Please
   setup is not part of the changelog.
7. The collection is not published to npm yet. Tags are the only release
   channel until the conditions in the review triggers are met.

## Alternatives Considered

### Keep commit pins only

Rejected. Pins stay reproducible but do not show how large an update is, and
there is no place to attach upgrade notes. Users of the skills CLI who do not
use a lockfile get no stable reference at all.

### Version each skill on its own

Rejected. Skills route to each other and share conventions, so a release of
one skill can change how another behaves. Independent versions would suggest
combinations that were never reviewed together and multiply the release work.

### Calendar versioning

Rejected. A date tells users when a release was made, not whether it breaks
their selection. Skill renames and removals are exactly the information users
need before they update.

### Publish an npm package now

Deferred. With pnpm and `skills sync`, a package would give projects
lockfile pins and Renovate updates. It also adds a publish pipeline, a package
name to maintain, and a different trust boundary: pnpm's `skills: true`
approves every future version of a package, while DALO binds approval to a
reviewed commit. Without concrete demand, these costs do not pay off yet.

## Consequences

- Users can see from the version number whether an update needs review, and
  breaking changes always come with migration notes.
- Commits that touch `skills/` or `instructions/` need accurate Conventional
  Commit types, because they now drive the version bump. Guidance changes have
  often used `docs`, which now means a patch; a change in behavior needs
  `feat`. With squash merges, the pull request title is the commit that
  counts.
- Release Please can exclude directories but not single root files. A `docs`
  or `fix` commit that only touches `README.md` still produces a patch
  release.
- DALO still advances to the latest commit, not the latest release. Tags
  help DALO users review changes, but DALO itself does not pin them until it
  supports advancing to a tag.
- Release notes become the public changelog. The site and README link to them
  instead of describing recent changes in prose.

## Review Triggers

Revisit the npm decision when a team asks to install the skills as a project
dependency, or when pnpm or the skills CLI becomes the main way projects share
skills. A package would then contain only `skills/` and `instructions/`, carry
the same version as the tag, and be published from CI with provenance.
Revisit the single collection version if skills start to ship on separate
schedules or if one discipline needs a breaking change much more often than
the others.
