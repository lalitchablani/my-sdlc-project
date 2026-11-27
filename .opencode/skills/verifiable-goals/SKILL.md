---
name: verifiable-goals
description: "Use when writing any task, step or brief. Amalgamated skill for principle 1.7 (Plan and specify)."
license: MIT
metadata:
  source: "skills/1.7-verifiable-goals/SKILL.md"
  principles: "1.7"
  principle: "1.7 Turn every task into a verifiable goal, with a check for each step"
  category: plan-and-specify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/1.7-verifiable-goals/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 1.7 Verifiable goals

Principle 1.7 (Plan and specify): Turn every task into a verifiable goal, with a check for each step

## When to use

Writing any task, step or brief.

## Producer: dos and don'ts

Do:
- Rewrite vague asks as 'done when <command/test> passes'
- Write the goal's criteria as numbered Given/When/Then lines, and make each check name the criterion number it proves
- Prefer automated checks; describe manual checks precisely when unavoidable
- Loop until the check passes, independently

Don't:
- Accept 'make it better' without a measurable target
- Declare done because the code looks right

## Steps

1. For each task write the success check
2. Run it to confirm it fails now
3. Build until it passes
4. Record the evidence

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a goal whose check could pass while the goal is unmet
- Find tasks with no check
- Find a check that names no criterion, a criterion no check names, or a criterion that is not numbered Given/When/Then
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy planning-and-task-breakdown (small tasks with explicit acceptance criteria), Addy spec-driven-development (testable success criteria) and spec-kit checklist and analyze agree: attach a runnable check to every task before work begins. Amalgam: every task and step carries a pass/fail check.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Further reading (link only)

These sources have no usable licence for copying or adapting, so nothing in this skill is taken from them. Read them at the source:

- [multica-ai/CLAUDE.md (Karpathy guidelines)](https://github.com/multica-ai/andrej-karpathy-skills/blob/2c606141936f1eeef17fa3043a72095b4765b9c2/CLAUDE.md) (No LICENSE file (README claims MIT))

## Test plan

- Test app: App A (CLI tool)
- Phase: Plan
- Test order: slot 15
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
