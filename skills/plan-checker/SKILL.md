---
name: plan-checker
description: 계획 파일에서 빠진 것과 모순을 찾는다. 고치지 않는다.
argument-hint: "[계획 파일]"
context: fork
agent: uks:plan-checker
background: false
disable-model-invocation: true
---

아래 계획 파일을 검토한다.

계획 파일: $ARGUMENTS

위가 비어 있으면 `docs/plans/`에서 가장 최근 파일을 검토하고, 어느 파일을 봤는지 첫 줄 바로 아래에 적는다. 계획 파일이 없으면 없다고 답하고 끝낸다.
