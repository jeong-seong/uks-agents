---
name: tester
description: Run this project and check that it really works. Fixes nothing.
argument-hint: "[what to check]"
context: fork
agent: uks:tester
background: false
disable-model-invocation: true
---

Run this project and check that it works.

What to check: $ARGUMENTS

If that is empty, check the basic usage described in the README and the tests.
