---
name: eval-skills-before-trusting
description: "Use when before adopting any skill (including the skills in this repo). Amalgamated skill for principle 8.5 (Agent operations)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/8.5-eval-skills-before-trusting/SKILL.md"
  principles: "8.5"
  principle: "8.5 Run a new or changed skill against evals before you rely on it"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.5-eval-skills-before-trusting/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 8.5 Eval skills before trusting

Principle 8.5 (Agent operations): Run a new or changed skill against evals before you rely on it

## When to use

Before adopting any skill (including the skills in this repo).

## Producer: dos and don'ts

Do:
- Run tasks with and without the skill
- Grade blind with a comparator agent
- Adopt only on a measurable win

Don't:
- Adopt skills on star count or vibes

## Steps

1. Pick eval tasks
2. Run A/B
3. Blind grade
4. Record result

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Check the grader did not know which run had the skill
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Anthropic skill-creator with its grader/comparator/analyzer agents (blind comparison) and wshobson eval-harness-first. PARTIAL overlap with 9.9; this is the pre-adoption eval. These test apps are its practical form.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 5
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
