---
name: debugger
description: Find the cause of a bug. Says where to fix it, but does not fix it.
argument-hint: "<symptom>"
context: fork
agent: uks:debugger
background: false
disable-model-invocation: true
---

Find the cause of this symptom.

Symptom: $ARGUMENTS

If that is empty, do not start. Ask what they did and what happened.
