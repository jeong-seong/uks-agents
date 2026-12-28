---
name: scout
description: 코드, 문서, 웹을 조사해서 짧게 요약한다. 고치지 않는다.
argument-hint: "<알고 싶은 것>"
context: fork
agent: uks:scout
background: false
disable-model-invocation: true
---

아래 내용을 조사한다.

알고 싶은 것: $ARGUMENTS

위가 비어 있으면 조사하지 말고, 무엇을 알고 싶은지 알려 달라고 답한다.
