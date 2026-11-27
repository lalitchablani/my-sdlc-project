---
name: vertical-slices-green-build
description: "Use when implementing any multi-step feature. Amalgamated skill for principle 3.14 (Code craft)."
license: MIT
metadata:
  source: "skills/3.14-vertical-slices-green-build/SKILL.md"
  principles: "3.14"
  principle: "3.14 Build in thin vertical slices, one at a time, each leaving the build green"
  category: code-craft
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/3.14-vertical-slices-green-build/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 3.14 Vertical slices green build

Principle 3.14 (Code craft): Build in thin vertical slices, one at a time, each leaving the build green

## When to use

Implementing any multi-step feature.

## Producer: dos and don'ts

Do:
- Build one end-to-end slice before widening
- Keep the build and tests green after each slice
- Commit per slice

Don't:
- Build all layers horizontally and integrate at the end
- Leave the build red between steps

## Steps

1. Pick the thinnest slice
2. Implement end to end
3. Run all checks; commit
4. Next slice

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a commit where the build was red
- Find layers built with no end-to-end path
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy incremental-implementation and /sdlc-build, Pocock to-tickets (tracer bullets) agree: one thin vertical slice at a time, build always green. PARTIAL overlap with 5.4 (stop the line) and 7.6 (small changes); kept as the build-time rule.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Build
- Test order: slot 63
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
