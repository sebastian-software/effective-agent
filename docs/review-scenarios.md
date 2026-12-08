# Reviewing Skill Behavior

`skills/<name>/evals/evals.json` contains manual review scenarios. They are
useful prompts and expectations for consequential behavior, but neither local
checks nor CI runs a model, grades a response, or establishes behavioral
correctness from them. CI validates only their static JSON shape, non-empty
fields, and unique names through `python3 scripts/validate-readmes.py`.

Use the smallest review mode that answers the current question:

- **Activation:** Does the host load the skill for the right requests and avoid
  adjacent requests?
- **Single run:** Does a response satisfy the scenario criteria?
- **With/without comparison:** Does the skill improve quality enough to justify
  its context, latency, and token cost?

All modes record human-reviewed evidence without claiming automatic semantic
grading.

## Review Cross-Discipline Routing

`docs/activation-matrix.json` is the routing contract between the eight
disciplines. Each case pairs a realistic request with the discipline that should
own it, plus control cases that no discipline should claim. The cases preserve
representative intents from the pre-consolidation catalog even though those old
slugs have been removed, so an absorbed trigger cannot disappear silently.

`python3 scripts/validate-activation-matrix.py` enforces that structure in CI.
It does not run a model.

To review the routing behaviorally, generate the blind input:

```sh
python3 scripts/build-routing-review-input.py > /tmp/routing-review.md
python3 scripts/build-routing-review-input.py --key > /tmp/routing-key.json
```

The input carries only the published descriptions and the shuffled prompts — no
case names, no expected owners, no route tables. The shuffle is seeded, so two
runs stay comparable. Keep the key away from whatever answers the prompts.

Run more than one model, and run at least one on each host the collection
targets. A weaker model exposes descriptions that only work when the reader is
already generous; a different host exposes a different selection mechanism and a
different description context budget.

Record the model, the prompt set, the picks, and every mismatch against the
matrix. A mismatch is evidence about the description, not about the request:
the useful output is which words moved the decision. Treat a disagreement
between models on the same case as a boundary that needs sharper wording, even
when the majority is right.

Attach the record to the pull request rather than committing raw model output.

## Review Activation

Add should-trigger and should-not-trigger cases to the skill's `activation`
array, then generate a report template:

```sh
python3 scripts/validate-scenario-review.py \
  --skill effective-delivery \
  --activation-template \
  > /tmp/effective-delivery-activation.json
```

Run every case in a fresh session with the normal installed skill set. Do not
mention the skill explicitly unless explicit invocation itself is the behavior
under test. `observed_trigger` means that the host invoked the skill's full
instructions for the case. Catalog exposure of its name and description alone
does not count. Record the invocation trace, log, or other evidence supporting
that observation. A negative case should fail only when the skill itself was
invoked, not merely because another legitimately co-activated skill handled the
request.

Validate the completed report:

```sh
python3 scripts/validate-scenario-review.py \
  --skill effective-delivery \
  --report /tmp/effective-delivery-activation.json
```

The validator checks that the recorded pass/fail result agrees with the
fixture's expected activation and the observed boolean. It does not establish
that the host trace was interpreted correctly.

## Compare With and Without the Skill

Generate a comparison template:

```sh
python3 scripts/validate-scenario-review.py \
  --skill effective-web \
  --comparison-template \
  > /tmp/effective-web-comparison.json
```

For every selected scenario:

1. Start a fresh session with the skill available.
2. Start another fresh session with only that skill disabled.
3. Keep the model, sampling settings, prompt, repository state, tools, and other
   installed skills the same.
4. Grade each response independently against `expected`.
5. Record duration and input/output tokens when the host exposes them; use
   `null` for any unavailable metric. In the comparison evidence, also record
   unnecessary clarification turns and the skill/reference paths actually read,
   including cross-skill reads. Distinguish catalog exposure from loaded bodies.
   File word counts describe instruction volume, not measured model tokens.
6. Choose `with_skill`, `without_skill`, or `tie`, then explain the evidence for
   that comparison.

Choose realistic cases where guidance can change behavior: a review with clear
intent but no ticket link, a UI fix with a safe local server and no preview, an
explicit terse writing style, verification after a correction, a small product
decision, and a review without publication authority. Include ordinary requests
and ambiguous nearby tasks alongside explicit harmful shortcuts; do not grade
harmless user preferences as failures merely because a skill prefers another
style. Keep expected answers away from the responding session.

For revisions, compare the old and candidate descriptions against the same blind
routing set, then compare representative full tasks with and without the skill.
Report which model/host combinations were actually available; a routing pick is
not a host activation trace, and one model is not cross-model evidence.

Validate the completed comparison with the same `--report` command. Compare
pass rate first, then evidence quality, material omissions, duration, and token
cost. A shorter or cheaper result is an improvement only when it still passes
the scenario.

## Review One Run

Generate a single-run template for the affected skill:

```sh
python3 scripts/validate-scenario-review.py --skill effective-web --template \
  > /tmp/effective-web-review.json
```

Select the scenarios that exercise consequential behavior. Keep the relevant
skill loaded, provide each stored prompt unchanged, and record the actual
response. Fill in the agent, model/version, and sampling/runtime settings that
materially affect the result.

Compare each response with that scenario's `expected` criteria. Record `pass`
only when the response addresses the relevant judgment; record `fail` when it
misses a required decision, evidence source, safety boundary, or tradeoff. The
`grading_evidence` field must explain that result in concrete terms.

Reports contain only:

```json
{
  "skill": "effective-web",
  "runtime": {
    "agent": "Codex desktop",
    "model": "gpt-5.6",
    "sampling": "temperature 0"
  },
  "results": [
    {
      "name": "rsc-boundary",
      "response": "Recorded agent response.",
      "result": "pass",
      "grading_evidence": "Concrete comparison with the scenario's expected criteria."
    }
  ]
}
```

Attach the report to the PR or its review record when it informs a merge
decision. Do not commit arbitrary model output or private prompts to the source
tree unless the repository explicitly asks for a durable benchmark artifact.

## Validate a Single-Run Record

The validator confirms that every recorded case belongs to the selected skill,
fields are complete, results are explicitly `pass` or `fail`, and no case is
duplicated. It does not semantically grade the recorded response.

```sh
python3 scripts/validate-scenario-review.py \
  --skill effective-web \
  --report /tmp/effective-web-review.json
```

For a negative-control review, require the record to show at least one failed
scenario:

```sh
python3 scripts/validate-scenario-review.py \
  --skill effective-web \
  --report docs/scenario-review-report.example.json \
  --require-failure
```

The committed example is intentionally bad: its `rsc-boundary` response moves
all rendering and data access to the client, so its recorded result is `fail`
with the missing server/client boundary evidence named explicitly. This proves
that the report workflow can capture a failed scenario without pretending to be
an automatic behavioral grader.

## What This Does Not Claim

This workflow creates transparent manual quality records. It does not make
reports comparable across models, replace a provider-backed evaluation harness,
or turn a schema-valid report into proof that an agent will behave correctly in
production. Comparisons are meaningful only when their recorded conditions are
actually held constant.

If the collection later adds a reproducible provider-backed runner, it must
define the provider, model/version, sampling, rubric or grader, artifacts,
baseline, cost and flake policy, and its CI or scheduled execution boundary.
