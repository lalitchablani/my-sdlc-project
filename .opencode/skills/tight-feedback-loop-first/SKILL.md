---
name: tight-feedback-loop-first
description: "Use when starting to debug anything non-trivial. Amalgamated skill for principle 5.2 (Debug and observe)."
license: MIT
metadata:
  source: "skills/5.2-tight-feedback-loop-first/SKILL.md"
  principles: "5.2"
  principle: "5.2 Build a tight, deterministic pass/fail feedback loop before hunting the bug"
  category: debug-and-observe
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.2-tight-feedback-loop-first/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 5.2 Tight feedback loop first

Principle 5.2 (Debug and observe): Build a tight, deterministic pass/fail feedback loop before hunting the bug

## When to use

Starting to debug anything non-trivial.

## Producer: dos and don'ts

Do:
- Build a single command that shows pass/fail in seconds
- Make it deterministic (seed, fixed input)
- Reuse it for every hypothesis

Don't:
- Debug by re-running the whole app manually
- Hunt the bug before you can reproduce it reliably

## Steps

1. Write the repro command
2. Confirm it fails consistently
3. Hypothesise and test with it
4. Keep it as a test

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Run the loop 5 times: same result?
- Check how long one iteration takes
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock diagnosing-bugs (build a fast deterministic pass/fail loop first) and Superpowers systematic-debugging. Amalgam: a one-command repro before hunting.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App C (brownfield bug-fix and refactor)
- Phase: Debug
- Test order: slot 100
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
