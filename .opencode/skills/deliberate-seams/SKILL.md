---
name: deliberate-seams
description: "Use when before writing tests or adding an external dependency. Amalgamated skill for principle 2.2 (Design and architecture)."
license: MIT
metadata:
  source: "skills/2.2-deliberate-seams/SKILL.md"
  principles: "2.2"
  principle: "2.2 Choose seams deliberately; the seam is where tests and adapters attach"
  category: design-and-architecture
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/2.2-deliberate-seams/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 2.2 Deliberate seams

Principle 2.2 (Design and architecture): Choose seams deliberately; the seam is where tests and adapters attach

## When to use

Before writing tests or adding an external dependency.

## Producer: dos and don'ts

Do:
- Name the seams up front (I/O, clock, network, storage)
- Put an interface at each seam; inject the real thing in production
- Test behaviour at seams, not internal calls

Don't:
- Mock internal collaborators that are not seams
- Add a seam everywhere 'just in case'

## Steps

1. List external effects
2. Define one seam per effect
3. Write tests against seams
4. Reviewer checks no test reaches past a seam

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a test that breaks on a refactor that kept behaviour
- Find an external effect with no seam
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock codebase-design, tdd and improve-codebase-architecture define a seam as the place tests and adapters attach; others (Feathers' legacy code via ciembor) use the same idea for brownfield work. Amalgam: choose seams on purpose at design time and test through them.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Design
- Test order: slot 18
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
