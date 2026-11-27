---
name: small-one-surface-edits
description: "Use when proposing any learned change. Amalgamated skill for principle 9.8 (Learn)."
license: MIT
metadata:
  source: "skills/9.8-small-one-surface-edits/SKILL.md"
  principles: "9.8"
  principle: "9.8 Keep each learned edit small, to one surface, and keep behaviour that already passes"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.8-small-one-surface-edits/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.8 Small one surface edits

Principle 9.8 (Learn): Keep each learned edit small, to one surface, and keep behaviour that already passes

## When to use

Proposing any learned change.

## Producer: dos and don'ts

Do:
- Change one surface (one skill, one rule) per edit
- Keep a record of passing behaviour to preserve

Don't:
- Rewrite whole skills from one failure

## Steps

1. Pick surface
2. Draft small edit
3. Run regression set

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find an edit touching several surfaces
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

muratcan self-improvement-loops (bounded proposals, preserve passing behaviour) and SkillOpt sleep: keep each learned edit small, to one surface.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 39
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
