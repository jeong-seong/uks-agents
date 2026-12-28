---
name: reviewer
description: 지금 바뀐 코드를 리뷰한다. 알리기만 하고 고치지 않는다.
argument-hint: "[볼 파일이나 계획 파일]"
context: fork
agent: uks:reviewer
background: false
disable-model-invocation: true
---

지금 바뀐 코드를 리뷰한다.

볼 것이나 참고할 것: $ARGUMENTS

- 위가 비어 있으면 아직 커밋하지 않은 변경 전체를 본다.
- 파일 이름이 있으면 바뀌지 않았더라도 그 파일을 본다.
- 계획 파일이 없으면 계획과 비교하는 부분은 건너뛴다.
