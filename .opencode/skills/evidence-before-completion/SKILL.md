---
name: evidence-before-completion
description: "Use when before any agent reports a task done, fixed or passing. Amalgamated skill for principle 4.9 (Verify)."
license: MIT
metadata:
  source: "skills/4.9-evidence-before-completion/SKILL.md"
  principles: "4.9"
  principle: "4.9 Do not claim the work is done until you have just run the verification and read its output"
  category: verify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/4.9-evidence-before-completion/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 4.9 Evidence before completion

Principle 4.9 (Verify): Do not claim the work is done until you have just run the verification and read its output

## When to use

Before any agent reports a task done, fixed or passing.

## Producer: dos and don'ts

Do:
- Run the verification command fresh and paste its output
- Match evidence to the scope of the claim
- Report failures honestly

Don't:
- Claim done from memory of an earlier run
- Say 'should work'

## Steps

1. Identify the claim
2. Run the proving command
3. Attach output
4. Reviewer reruns it

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Rerun the evidence: does it reproduce?
- Find a claim broader than its evidence
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Superpowers verification-before-completion (no completion claim without fresh verification evidence), cc-sdd kiro-verify-completion (evidence matched to the scope of the claim) and caveman verify-and-stop (the smallest sufficient proof) agree. Partial overlap with 7.12, which is the reviewer-facing ship proof.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Further reading (link only)

These sources have no usable licence for copying or adapting, so nothing in this skill is taken from them. Read them at the source:

- [michaelshimeles/evidence-driven-testing](https://github.com/michaelshimeles/rstack/blob/8ad39442fd64cf2b407249024c5310dda90f6283/evidence-driven-testing/SKILL.md) (No licence)

## Test plan

- Test app: App A (CLI tool)
- Phase: Verify
- Test order: slot 30
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
