---
name: reviewer
description: Review the code that has changed. Reports only, fixes nothing.
argument-hint: "[files or plan file]"
context: fork
agent: uks:reviewer
background: false
disable-model-invocation: true
---

Review the code that has changed.

What to look at or refer to: $ARGUMENTS

- If that is empty, look at every change that has not been committed.
- If it names files, look at them even if they have not changed.
- Without a plan file, skip the comparison with the plan.
