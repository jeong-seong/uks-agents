---
name: idea
description: 만들기 전에 방향이 서로 다른 아이디어를 3~5개 낸다. 만들지는 않는다.
argument-hint: "<만들 것이나 고민>"
context: fork
agent: uks:idea
background: false
disable-model-invocation: true
---

아래 내용으로 아이디어를 낸다.

만들 것이나 고민: $ARGUMENTS

- 위가 비어 있으면 아이디어를 내지 말고, 무엇을 만들고 싶은지 알려 달라고 답한다.
- 프로젝트 폴더에 README가 있으면 그것만 읽고 어떤 프로젝트인지 참고한다.
