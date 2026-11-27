---
name: ledger-of-edits
description: "Use when every Learn decision. Amalgamated skill for principle 9.12 (Learn)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/9.12-ledger-of-edits/SKILL.md"
  principles: "9.12"
  principle: "9.12 Keep a record of every accepted and rejected edit"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.12-ledger-of-edits/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 9.12 Ledger of edits

Principle 9.12 (Learn): Keep a record of every accepted and rejected edit

## When to use

Every Learn decision.

## Producer: dos and don'ts

Do:
- Log date, change, evidence, decision and reason in a ledger file
- Include rejected edits

Don't:
- Keep only the accepted changes with no history

## Steps

1. Write entry
2. Commit ledger

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a decision missing from the ledger
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

muratcan self-improvement-loops, SkillOpt (adoption records) and Trail of Bits skill-improver: keep a record of every accepted and rejected edit.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 43
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
