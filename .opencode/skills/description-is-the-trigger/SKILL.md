---
name: description-is-the-trigger
description: "Use when writing or reviewing a skill's frontmatter. Amalgamated skill for principle 8.4 (Agent operations)."
license: MIT
metadata:
  source: "skills/8.4-description-is-the-trigger/SKILL.md"
  principles: "8.4"
  principle: "8.4 The skill description is the trigger; put the 'when to use' there"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.4-description-is-the-trigger/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 8.4 Description is the trigger

Principle 8.4 (Agent operations): The skill description is the trigger; put the 'when to use' there

## When to use

Writing or reviewing a skill's frontmatter.

## Producer: dos and don'ts

Do:
- Write the description as 'Use when ...' with concrete triggers
- Test triggering with sample prompts

Don't:
- Describe what the skill is instead of when to use it

## Steps

1. Write description
2. Run trigger tests
3. Adjust

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Give 5 prompts that should and 5 that shouldn't trigger: check results
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Anthropic skill-creator, plugin-dev skill-development and skill-reviewer: the description decides when a skill fires, so 'when to use' goes there.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 4
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
