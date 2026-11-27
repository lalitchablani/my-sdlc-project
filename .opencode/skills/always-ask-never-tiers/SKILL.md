---
name: always-ask-never-tiers
description: "Use when setting up an agent's permissions for a project. Amalgamated skill for principle 6.2 (Secure)."
license: MIT
metadata:
  source: "skills/6.2-always-ask-never-tiers/SKILL.md"
  principles: "6.2"
  principle: "6.2 Sort actions into always do, ask first and never do"
  category: secure
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/6.2-always-ask-never-tiers/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 6.2 Always ask never tiers

Principle 6.2 (Secure): Sort actions into always do, ask first and never do

## When to use

Setting up an agent's permissions for a project.

## Producer: dos and don'ts

Do:
- Write three lists: always (run tests), ask coordinator (add deps, migrations), never (push to main, touch secrets)
- Put them in the always-on rules file

Don't:
- Leave permissions implicit
- Route 'ask first' items to the human mid-loop

## Steps

1. Draft tiers
2. Add to rules
3. Enforce with hooks where possible
4. Reviewer audits transcript against tiers

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a never-action taken
- Find an ask-first action taken without asking
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy security-and-hardening only: sort agent actions into always do, ask first, never do. In the coordinator model 'ask first' goes to the coordinator, not the human.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Secure
- Test order: slot 75
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
