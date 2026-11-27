---
name: clarity-over-cleverness
description: "Use when after a task's tests pass, before review. Amalgamated skill for principle 3.8 (Code craft)."
license: MIT
metadata:
  source: "skills/3.8-clarity-over-cleverness/SKILL.md"
  principles: "3.8"
  principle: "3.8 Prefer clarity over cleverness"
  category: code-craft
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/3.8-clarity-over-cleverness/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 3.8 Clarity over cleverness

Principle 3.8 (Code craft): Prefer clarity over cleverness

## When to use

After a task's tests pass, before review.

## Producer: dos and don'ts

Do:
- Run a simplification pass with tests green
- Prefer explicit names and straightforward control flow
- Keep behaviour identical

Don't:
- Use dense one-liners or clever tricks to save lines
- Simplify without tests protecting behaviour

## Steps

1. Confirm tests green
2. Simplify
3. Re-run tests
4. Reviewer reads it cold

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a line a new engineer would need to puzzle over
- Confirm behaviour unchanged by tests
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy code-simplification and /code-simplify, Anthropic code-simplifier agents: prefer explicit, readable code; simplify after green. Amalgam: a simplification pass with behaviour locked by tests.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Build
- Test order: slot 24
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
