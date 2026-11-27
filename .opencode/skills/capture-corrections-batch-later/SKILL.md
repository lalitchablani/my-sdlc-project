---
name: capture-corrections-batch-later
description: "Use when during and after runs. Amalgamated skill for principle 9.11 (Learn)."
license: MIT
metadata:
  source: "skills/9.11-capture-corrections-batch-later/SKILL.md"
  principles: "9.11"
  principle: "9.11 Capture corrections as they happen; process them later in a batch"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.11-capture-corrections-batch-later/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.11 Capture corrections batch later

Principle 9.11 (Learn): Capture corrections as they happen; process them later in a batch

## When to use

During and after runs.

## Producer: dos and don'ts

Do:
- Queue corrections and reviewer catches into a file as they occur
- Process the queue at end of run

Don't:
- Edit skills mid-run on each correction

## Steps

1. Capture
2. Queue
3. Batch process at end

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a correction in the transcript missing from the queue
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

claude-reflect (hooks queue corrections) and Kulaxyz self-learning: capture corrections as they happen; process them later in a batch.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 42
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
