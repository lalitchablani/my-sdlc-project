---
name: progressive-disclosure
description: "Use when writing any skill. Amalgamated skill for principle 8.3 (Agent operations)."
license: MIT
metadata:
  source: "skills/8.3-progressive-disclosure/SKILL.md"
  principles: "8.3"
  principle: "8.3 When you write a skill, layer it: a short description that is always loaded, a body loaded on trigger, and references loaded on demand"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.3-progressive-disclosure/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 8.3 Progressive disclosure

Principle 8.3 (Agent operations): When you write a skill, layer it: a short description that is always loaded, a body loaded on trigger, and references loaded on demand

## When to use

Writing any skill.

## Producer: dos and don'ts

Do:
- Keep SKILL.md body short; move detail to reference files
- Link references from the body with when-to-read notes

Don't:
- Put everything in one huge SKILL.md

## Steps

1. Draft body
2. Split references
3. Check token size

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Measure body tokens; find reference-worthy detail inline
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Anthropic skill-creator and plugin-dev skill-development, Stratos core and muratcan context-fundamentals: short description always loaded, body on trigger, references on demand. PARTIAL overlap with 8.1.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 3
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
