---
description: "Get the reviewed change merged and released through the gates. Runs the Review & ship loop with fresh-context producers and adversarial reviewers."
agent: coordinator
subagent: false
---
<!-- Installed from ai-sdlc-loop commands/ship.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# /sdlc-ship

Get the reviewed change merged and released through the gates.

For the coordinator. The human gives this command to the [coordinator](../agents/coordinator.md) only; the coordinator runs the loop on its own and reports at the end of the cycle.

Task: $ARGUMENTS

## Register

The shared surface register is where this run's agents write their assumptions, open questions and blockers, as register-request blocks. If the arguments above contain `--register <path>`, use that path and take the flag out of the task. Otherwise use the default, `.ai-sdlc/register.jsonl`. Put the path in every brief. Treat the register as your inbox and pull it proactively, and write the register-request block of any agent that cannot write to it out verbatim, as the [coordinator](../agents/coordinator.md) file says; its format is in [agents/README.md#the-shared-surface-register](../../.ai-sdlc/agents.md#the-shared-surface-register).

## Loop

Phases, in order: Review & ship.

For each phase that runs:

1. Pick, from the phase's skills below, only the ones that apply to the task (1.8, 8.1). Write the brief to a file: the task, the acceptance criteria, the files to read, the skill IDs that apply, the register path, and where to write the output and the review.
2. Start the phase's producer in a fresh context with the brief (8.7).
3. Start the phase's reviewer in a fresh context with the brief's task and acceptance criteria and the producer's output, not its transcript or reasoning.
4. On a reviewer FAIL, start a new producer with the brief and the findings file, then a new reviewer. After three FAILs in a row, stop the phase and record it as failed with its findings (5.5).
5. On PASS, record the output and the review file for the coordinator's end-of-cycle report, and pull the register for the new entries from this phase. Do not ask the human anything here.

## Phases and the skills they load

### Review & ship

Producer: [review-and-ship-producer](../agents/review-and-ship-producer.md), which loads each skill's dos and don'ts together. Reviewer: [review-and-ship-reviewer](../agents/review-and-ship-reviewer.md), which loads only each skill's adversarial reviewer checks and don'ts.

Skill IDs: 5.15, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11, 7.12.

- [5.15 alerts-ship-with-runbooks](../skills/alerts-ship-with-runbooks/SKILL.md): Every alert ships with a minimal runbook
- [7.1 separate-reviewer-early-and-often](../skills/separate-reviewer-early-and-often/SKILL.md): Review the work at the end of each phase, using a separate reviewer subagent that did not write it
- [7.2 five-axis-review](../skills/five-axis-review/SKILL.md): Review on five axes: correctness, readability, architecture, security, performance
- [7.3 approve-on-improved-health](../skills/approve-on-improved-health/SKILL.md): Approve when a change improves code health, not when it is perfect
- [7.4 review-against-standards-and-spec](../skills/review-against-standards-and-spec/SKILL.md): Review against both the standards and the spec, in parallel
- [7.5 severity-ranked-findings](../skills/severity-ranked-findings/SKILL.md): Rank findings by severity (P0-P3)
- [7.6 small-focused-changes](../skills/small-focused-changes/SKILL.md): Keep each change, meaning one commit or pull request, small and about one thing, so it is easy to review and to revert
- [7.7 worktree-per-task](../skills/worktree-per-task/SKILL.md): One worktree and branch per task and per agent
- [7.8 protect-main](../skills/protect-main/SKILL.md): Never commit to main or force-push
- [7.9 no-skippable-gates](../skills/no-skippable-gates/SKILL.md): No quality gate is skippable: fix the code, don't disable the check
- [7.10 shift-left-ci](../skills/shift-left-ci/SKILL.md): Shift checks left and release in small, frequent batches, so problems show up early and each release carries little risk
- [7.11 feature-flag-lifecycle](../skills/feature-flag-lifecycle/SKILL.md): Give feature flags a lifecycle that ends in removing them
- [7.12 before-and-after-proof](../skills/before-and-after-proof/SKILL.md): Attach before-and-after proof to each change you ship, such as test output, screenshots or measurements, so a reviewer can see the effect
