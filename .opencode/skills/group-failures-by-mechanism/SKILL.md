---
name: group-failures-by-mechanism
description: "Use when learn step with several failures. Amalgamated skill for principle 9.6 (Learn)."
license: MIT
metadata:
  source: "skills/9.6-group-failures-by-mechanism/SKILL.md"
  principles: "9.6"
  principle: "9.6 Group failures by the mechanism behind them, not by error text"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.6-group-failures-by-mechanism/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.6 Group failures by mechanism

Principle 9.6 (Learn): Group failures by the mechanism behind them, not by error text

## When to use

Learn step with several failures.

## Producer: dos and don'ts

Do:
- Cluster failures by cause mechanism
- Fix one mechanism per edit

Don't:
- Group by error message

## Steps

1. List failures
2. Cluster by mechanism
3. Rank
4. Fix top cluster

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find two clusters with the same mechanism
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

muratcan self-improvement-loops: group failures by the mechanism behind them, not by error text.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 37
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
