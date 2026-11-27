---
name: separate-reviewer-early-and-often
description: "Use when after every task or slice, not only at the end. Amalgamated skill for principle 7.1 (Review and ship)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/7.1-separate-reviewer-early-and-often/SKILL.md"
  principles: "7.1"
  principle: "7.1 Review the work at the end of each phase, using a separate reviewer subagent that did not write it"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.1-separate-reviewer-early-and-often/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 7.1 Separate reviewer early and often

Principle 7.1 (Review and ship): Review the work at the end of each phase, using a separate reviewer subagent that did not write it

## When to use

After every task or slice, not only at the end.

## Producer: dos and don'ts

Do:
- Dispatch a fresh reviewer with the diff, the task and the spec excerpt
- Review after each task, before the next starts
- Fix blocking findings before moving on

Don't:
- Let the implementer review its own work
- Batch all review to the end

## Steps

1. Finish task
2. Dispatch reviewer
3. Fix findings
4. Re-review if changes were material

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Check the reviewer was a fresh context
- Find tasks merged without review
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Superpowers requesting-code-review (with code-reviewer.md) and subagent-driven-development, Pocock code-review and many wshobson code-reviewer copies (identical files) agree: a separate reviewer subagent after each task. PARTIAL overlap with 8.7; proposed sharpening: 7.1 owns review, 8.7 owns fact-finding.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: App A (CLI tool)
- Phase: Review & ship
- Test order: slot 32
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
