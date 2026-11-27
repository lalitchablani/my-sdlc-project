---
name: answer-first-terse
description: "Use when agent-to-agent messages and reports. Amalgamated skill for principle 8.9 (Agent operations)."
license: MIT
metadata:
  source: "skills/8.9-answer-first-terse/SKILL.md"
  principles: "8.9"
  principle: "8.9 Answer first, cut ceremony, keep code and errors verbatim"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.9-answer-first-terse/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 8.9 Answer first terse

Principle 8.9 (Agent operations): Answer first, cut ceremony, keep code and errors verbatim

## When to use

Agent-to-agent messages and reports.

## Producer: dos and don'ts

Do:
- Lead with the result
- Cut preamble and filler
- Quote code and errors verbatim

Don't:
- Paraphrase error messages
- Pad reports

## Steps

1. Draft
2. Cut to essentials
3. Keep verbatim bits

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a paraphrased error
- Measure tokens vs baseline
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

caveman family (caveman, ultracave, megacave, caveman-compress): answer first, cut filler, keep code and errors verbatim. Token-reduction rule for agent-to-agent traffic.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 9
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
