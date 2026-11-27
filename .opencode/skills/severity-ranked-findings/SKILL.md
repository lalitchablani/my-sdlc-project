---
name: severity-ranked-findings
description: "Use when writing review findings. Amalgamated skill for principle 7.5 (Review and ship)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/7.5-severity-ranked-findings/SKILL.md"
  principles: "7.5"
  principle: "7.5 Rank findings by severity (P0-P3)"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.5-severity-ranked-findings/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 7.5 Severity ranked findings

Principle 7.5 (Review and ship): Rank findings by severity (P0-P3)

## When to use

Writing review findings.

## Producer: dos and don'ts

Do:
- Tag each finding P0 (security/data loss/correctness) to P3 (nit)
- Block on P0/P1 only

Don't:
- Mix nits with blockers untagged

## Steps

1. Write finding
2. Assign severity
3. Decide block

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a mis-ranked finding (e.g. data loss as P2)
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

sanyuan code-review-expert (P0-P3 with merge-blocking rules); Trail of Bits review workers also rank. Amalgam: every finding carries P0-P3 and P0/P1 block.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Further reading (link only)

These sources have no usable licence for copying or adapting, so nothing in this skill is taken from them. Read them at the source:

- [anthropics/attack-surface-analysis](https://github.com/anthropics/claude-plugins-official/blob/0fbfda5a91f4adc311daca25acc99132f40f0b6e/plugins/claude-security/skills/attack-surface-analysis/SKILL.md) (Proprietary (Anthropic claude-security licence))

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 85
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
