---
name: plan-checker
description: Find gaps and contradictions in a plan file. Does not edit it.
argument-hint: "[plan file]"
context: fork
agent: uks:plan-checker
background: false
disable-model-invocation: true
---

Check this plan file.

Plan file: $ARGUMENTS

If that is empty, check the most recent file in `docs/plans/` that does not end in `-decisions.md` and name it right below the first line. If there is no plan file, say so and stop.
