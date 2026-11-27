---
name: enforce-standards-at-review
description: "Use when deciding where a standard lives. Amalgamated skill for principle 9.2 (Learn)."
license: MIT
metadata:
  source: "skills/9.2-enforce-standards-at-review/SKILL.md"
  principles: "9.2"
  principle: "9.2 Enforce standards at review, not by loading them into the implementer's context"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.2-enforce-standards-at-review/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.2 Enforce standards at review

Principle 9.2 (Learn): Enforce standards at review, not by loading them into the implementer's context

## When to use

Deciding where a standard lives.

## Producer: dos and don'ts

Do:
- Put enforcement checklists in reviewer briefs
- Give producers only the short dos and don'ts

Don't:
- Load full standards into every implementer

## Steps

1. Sort standards
2. Assign to reviewer briefs
3. Measure implementer context

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a long standards doc in an implementer brief
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock retro and agent-os index-standards: keep standards in the reviewer's context, not loaded into every implementer. Matches producers-get-dos-and-donts, reviewers-enforce.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 34
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
