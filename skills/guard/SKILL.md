---
name: guard
description: Look for keys, personal data and security problems in the changed code. Fixes nothing.
argument-hint: "[files or folder]"
context: fork
agent: uks:guard
background: false
disable-model-invocation: true
---

Check the changed code for security problems.

What to look at: $ARGUMENTS

- If that is empty, look at every change that has not been committed.
- If it names files or a folder, look there even if nothing has changed.
