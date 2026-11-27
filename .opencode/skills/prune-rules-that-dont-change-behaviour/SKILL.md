---
name: prune-rules-that-dont-change-behaviour
description: "Use when periodically, and when a rules file grows. Amalgamated skill for principle 9.3 (Learn)."
license: MIT
metadata:
  source: "skills/9.3-prune-rules-that-dont-change-behaviour/SKILL.md"
  principles: "9.3"
  principle: "9.3 Remove or clarify rules that don't change behaviour"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.3-prune-rules-that-dont-change-behaviour/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.3 Prune rules that dont change behaviour

Principle 9.3 (Learn): Remove or clarify rules that don't change behaviour

## When to use

Periodically, and when a rules file grows.

## Producer: dos and don'ts

Do:
- For each rule ask: what behaviour would change without it?
- Remove or rewrite rules with no effect

Don't:
- Keep adding rules forever

## Steps

1. List rules
2. Test removal on held-out tasks
3. Remove
4. Log

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a rule no transcript ever shows applied
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock retro: remove or clarify rules that do not change behaviour. Few other files do this explicitly.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 35
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
