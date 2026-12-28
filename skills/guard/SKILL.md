---
name: guard
description: 지금 바뀐 코드에서 키, 개인정보, 보안 문제를 찾는다. 고치지 않는다.
argument-hint: "[볼 파일이나 폴더]"
context: fork
agent: uks:guard
background: false
disable-model-invocation: true
---

지금 바뀐 코드를 보안 쪽으로 검사한다.

볼 것: $ARGUMENTS

- 위가 비어 있으면 아직 커밋하지 않은 변경 전체를 본다.
- 파일이나 폴더 이름이 있으면 바뀌지 않았더라도 그곳을 본다.
