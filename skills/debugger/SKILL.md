---
name: debugger
description: 버그의 원인을 찾는다. 고치지 않고 고칠 곳만 알린다.
argument-hint: "<증상>"
context: fork
agent: uks:debugger
background: false
disable-model-invocation: true
---

아래 증상의 원인을 찾는다.

증상: $ARGUMENTS

위가 비어 있으면 찾기 시작하지 말고, 무엇을 했을 때 어떤 일이 생기는지 알려 달라고 답한다.
