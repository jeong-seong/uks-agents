# uks-agents

Claude Code에서 개발을 **조사 → 아이디어 → 기획 → 계획 → 만들기 → 코드 리뷰 → 실행 확인** 순서로 진행하는 플러그인입니다. 역할이 나뉜 서브 에이전트 8개가 일을 나눠 맡고, 정하는 일은 사용자가 합니다.

> **English:** A Claude Code plugin that takes a feature from research and ideas through planning, building, code review and an actual run-check, using eight single-purpose subagents. You approve the design before any code is written. Prompts are written in Korean; the agents answer in the language you use.

## 설치

Claude Code에서 두 줄을 차례로 실행합니다.

```
/plugin marketplace add jeong-seong/uks-agents
```

```
/plugin install uks@uks-agents
```

## 쓰는 법

전체를 맡길 때:

```
/uks:make 할 일 목록에 마감일 기능 추가
```

새 기능, 작은 수정, 버그 중 무엇인지 스스로 나누고, 크기에 맞게 에이전트를 부릅니다. 중요한 일이면 앞에 `꼼꼼히`를 붙입니다.

```
/uks:make 꼼꼼히 로그인 기능
```

역할 하나만 부를 수도 있습니다. 알려 주기만 하고 고치지 않습니다.

| 명령 | 하는 일 |
|---|---|
| `/uks:scout <알고 싶은 것>` | 코드, 문서, 웹을 조사합니다. 맞는 스킬도 찾아 줍니다 |
| `/uks:idea <만들 것>` | 방향이 다른 아이디어를 3~5개 냅니다 |
| `/uks:plan-checker [계획 파일]` | 계획에서 빠진 것을 찾습니다 |
| `/uks:reviewer` | 지금 바뀐 코드를 리뷰합니다 |
| `/uks:tester [확인할 것]` | 실제로 실행해서 되는지 봅니다 |
| `/uks:guard` | 바뀐 코드에서 키, 개인정보, 보안 문제를 찾습니다 |
| `/uks:debugger <증상>` | 버그의 원인을 찾습니다 |

모든 명령은 직접 부를 때만 실행됩니다.

## 지키는 것

- 승인하기 전에는 코드를 만들지 않습니다.
- 코드를 고치는 에이전트는 `maker` 하나뿐입니다. 검사하는 쪽은 고치지 않습니다.
- 커밋은 묻고 합니다. push, 병합, 배포는 하지 않습니다.
- 같은 문제를 끝없이 고치지 않습니다. 2번 고쳐도 안 되면 원인부터 찾고, 그래도 안 되면 물어봅니다.
- 끝날 때 확인한 것과 **확인하지 못한 것**을 나눠서 알려 줍니다.

## 토큰

에이전트를 부를 때마다 토큰을 씁니다. 쓰는 만큼 내 Claude 사용량에서 나갑니다. 고칠 것이 없을 때 부르는 횟수입니다.

| 작은 수정 | 버그 | 새 기능 | 새 기능 (꼼꼼히) |
|---|---|---|---|
| 2번 | 4번 | 8번 | 12번 |

토큰을 아끼고 싶으면 `/uks:reviewer`처럼 필요한 역할만 부르세요.

## 알아둘 점

- superpowers처럼 작업 순서를 정하는 다른 플러그인과 함께 켜면 순서가 섞일 수 있습니다.
- 화면 확인은 브라우저 도구가 있을 때만 합니다. 없으면 확인하지 못했다고 알려 줍니다.
- 유튜브는 `yt-dlp`가 깔려 있을 때 자막만 읽습니다. 영상 자체는 보지 못합니다.
- `guard`가 아무것도 찾지 못해도 안전하다는 뜻은 아닙니다. 전문 보안 점검을 대신하지 않습니다.
- 추천받은 스킬은 설치하기 전에 내용을 직접 읽어 보세요. 남이 쓴 지시가 들어 있습니다.

## 라이선스

[MIT](LICENSE)
