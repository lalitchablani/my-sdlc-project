---
name: human-approves-learned-changes
description: "Use when end of each run. Amalgamated skill for principle 9.10 (Learn)."
license: MIT
metadata:
  source: "skills/9.10-human-approves-learned-changes/SKILL.md"
  principles: "9.10"
  principle: "9.10 A human approves each learned change before it goes live"
  category: learn
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/9.10-human-approves-learned-changes/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 9.10 Human approves learned changes

Principle 9.10 (Learn): A human approves each learned change before it goes live

## When to use

End of each run.

## Producer: dos and don'ts

Do:
- Present each proposed change with evidence in one review batch
- Apply only approved changes

Don't:
- Auto-apply learned edits to live skills

## Steps

1. Batch proposals
2. Human reviews
3. Apply approved
4. Log all

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a live change with no approval record
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

claude-reflect /reflect (approval per fix), Anthropic hookify conversation-analyzer, SkillOpt adopt and caveman-learn: a human approves each learned change. This is the one human touchpoint in the loop.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Learn
- Test order: slot 41
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
