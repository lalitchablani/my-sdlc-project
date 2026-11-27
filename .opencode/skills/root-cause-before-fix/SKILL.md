---
name: root-cause-before-fix
description: "Use when any bug, test failure or unexpected behaviour. Amalgamated skill for principle 5.1 (Debug and observe)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/5.1-root-cause-before-fix/SKILL.md"
  principles: "5.1"
  principle: "5.1 No fixes without root-cause investigation first: trace back to the original trigger, not where the symptom showed up."
  category: debug-and-observe
  aliases: "9.4"
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.1-root-cause-before-fix/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 5.1 Root cause before fix

Principle 5.1 (Debug and observe): No fixes without root-cause investigation first: trace back to the original trigger, not where the symptom showed up.

Merged duplicates (aliases): 9.4. See MERGES.md.

## When to use

Any bug, test failure or unexpected behaviour.

## Producer: dos and don'ts

Do:
- State the root cause in one sentence before writing a fix
- Trace the bad value back to the original trigger, not where the symptom showed up
- Fix at the source; add defence in depth if useful
- In Learn, trace an agent failure to its original trigger the same way

Don't:
- Patch the symptom where the error appears
- Try random changes until the test passes

## Steps

1. Gather evidence
2. Trace backwards to the trigger
3. State the root cause
4. Fix at the source; reviewer challenges the causal chain

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Ask: would this fix prevent the same bug from another caller?
- Find a fix with no stated cause
- Check the trigger, not the symptom, was fixed
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Superpowers systematic-debugging (with root-cause-tracing.md), Addy debugging-and-error-recovery, cc-sdd kiro-debug, steipete five and the wshobson debugger agents agree: no fix without a root cause. Tracing back to the original trigger, formerly principle 9.4, is the same technique and is merged in. The Learn step reuses it when analysing why an agent failed.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: App C (brownfield bug-fix and refactor)
- Phase: Debug
- Test order: slot 99
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
