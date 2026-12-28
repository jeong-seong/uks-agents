---
name: tester
description: 지금 프로젝트를 실제로 실행해서 되는지 확인한다. 고치지 않는다.
argument-hint: "[확인할 것]"
context: fork
agent: uks:tester
background: false
disable-model-invocation: true
---

지금 프로젝트를 실행해서 되는지 확인한다.

확인할 것: $ARGUMENTS

위가 비어 있으면 README에 적힌 기본 사용법과 테스트를 확인한다.
