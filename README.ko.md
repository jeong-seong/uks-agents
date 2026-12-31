<p align="center">
  <img src="assets/logo.png" width="340" alt="uks">
</p>

<p align="center">
  <b>한 줄로 말하면, 모자란 것을 묻고, 만들고, 정말 되는지 확인합니다.</b><br>
  Claude Code와 Codex에서 쓰는 플러그인입니다. 일은 서브 에이전트 9개가 하고, 정하는 것은 내가 합니다.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjeong-seong%2Fuks-agents%2Fmain%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=111111&style=flat-square" alt="버전">
  <img src="https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex-111111?style=flat-square" alt="Claude Code와 Codex에서 사용">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT 라이선스"></a>
</p>

<p align="center"><a href="README.md">English</a> | 한국어</p>

<p align="center">
  <img src="assets/one-line.ko.png" width="820" alt="내가 치는 말: /uks 딸 생일에 할 게임 만들어 줘. uks가 누가 하는지, 절대 있으면 안 되는 일은 무엇인지, 줄 수 있는 재료는 무엇인지 묻습니다. 그다음 내가 승인하는 주문서: 거실 태블릿에서 여는 링크 하나, 한 번 누르면 바로 시작, 주인공은 우리 강아지, 발판 끝을 0.1초 지나서 눌러도 뛰어짐, 첫 정원을 소리까지 완성.">
</p>

<p align="center"><sub>어떤 모습인지 보여 주려고 만든 예입니다.</sub></p>

## 설치

**Claude Code**

```
/plugin marketplace add jeong-seong/uks-agents
```

```
/plugin install uks@uks-agents
```

**Codex** (터미널에서 실행, CLI와 앱 모두)

```
codex plugin marketplace add jeong-seong/uks-agents
```

```
codex plugin add uks@uks-agents
```

그다음 프로젝트 폴더에서 하고 싶은 것을 적습니다. Codex에서는 `/uks` 대신 `$uks:make`라고 칩니다.

```
/uks 할 일 목록에 마감일 기능 추가
```

## 이렇게 일합니다

1. **묻습니다.** 짧은 설문에 번호로 답하면 됩니다. 전문가라면 알 만한 것은 나에게 묻지 않고 찾아서 채웁니다.
2. **보여 줍니다.** 새 화면이면 첫 화면 시안 세 가지가 브라우저에 열립니다. 마음에 드는 것을 누릅니다.
3. **내가 승인합니다.** 그 전에는 코드를 만들지 않습니다.
4. **만들고 결과를 보여 줍니다.** 바꾸고 싶은 것은 몇 번이든 말하면 됩니다.
5. **다른 에이전트가 검사합니다.** 만들지 않은 쪽이 코드를 읽고, 필요하면 실행해 보고 새어 나간 키도 찾습니다. 확인하지 못한 것은 못 했다고 적습니다.

웹사이트, 앱, 게임, 발표 자료, 엑셀, 제안서도 같은 방식입니다. 큰일은 한 조각을 완성하는 것부터 시작합니다. [안내서에서 더 보기](docs/guide.ko.md)

## 맞장구만 치지 않습니다

카페 도장 쿠폰 앱을 부탁하면서, 일부러 허점이 있는 의견을 내 봤습니다. 나온 답을 줄여서 옮긴 것입니다.

> **나:** 계산대에 붙은 QR을 손님이 직접 찍으면 도장이 바로 쌓이게 하자. 로그인도 없이.
>
> **uks:** 손님이 찍는 방식과 로그인 없는 것은 그대로 가면 좋겠어요. 다만 QR을 사진으로 찍어 두면 집에서도 도장이 쌓여요. 커피를 안 사고도 무료 음료를 받을 수 있는 거죠. 손님이 찍으면 가게 화면에 뜨고, 직원이 확인을 한 번 눌러야 찍히게 하면 어때요?

## 명령

**`/uks`와 내 말이면 됩니다.** 무엇을 해야 할지는 uks가 정합니다. 하나만 시키고 싶을 때는 이름으로 부릅니다.

| 명령 | 하는 일 |
|---|---|
| `/uks:make` | 새 기능, 버그, 작은 수정을 끝까지 맡기기 |
| `/uks:idea` | 만들기 전에 아이디어 3~5개 받기 |
| `/uks:scout` | 코드나 자료 조사하기, 맞는 스킬 찾기 |
| `/uks:plan-checker` | 계획에서 빠진 것 찾기 |
| `/uks:reviewer` | 지금 바뀐 코드 리뷰받기 |
| `/uks:tester` | 정말 되는지 실행해 보기 |
| `/uks:guard` | 키, 개인정보, 보안 문제 찾기 |
| `/uks:debugger` | 버그의 원인 찾기 |
| `/uks:writer` | 자소서, 제안서, 마케팅 문구, README 쓰기 |

`make`를 뺀 여덟은 각각 하나의 서브 에이전트입니다. 아홉 번째는 `/uks:make`가 부르는 `maker`이고, 만드는 일을 맡습니다.

## 하지 않는 것

- 승인하기 전에 코드 만들기
- 만든 쪽이 스스로 통과시키기. 작은 일도 만들지 않은 에이전트가 다시 봅니다.
- 묻지 않고 커밋하기. push, 병합, 배포는 아예 하지 않습니다.
- 원래 있던 파일이나 자료를 묻지 않고 지우거나 덮어쓰기

## 시험 결과

| 6개 중 6개 | 2개 중 2개 | 2개 중 2개 | 테스트는 모두 통과 |
|:---:|:---:|:---:|:---:|
| 심어 둔 버그를 `reviewer`가 찾음 | 보안 구멍을 `guard`가 찾음 | 버그 원인을 `debugger`가 찾음 | 켜면 바로 꺼지는 프로그램을 `tester`가 잡아냄 |

예전 버전에서 작은 시험용 프로그램으로 대부분 한 번씩 해 본 결과라, 다른 프로젝트에서도 똑같다는 뜻은 아닙니다. 같은 홈페이지를 0.3.3과 0.4.0으로 한 번씩 만들었을 때는 100점 만점에 67.2점과 72.5점이 나왔습니다. [약했던 점까지 전부 보기](docs/guide.ko.md#시험-결과)

## 시간과 토큰

쓰는 만큼 내 Claude나 ChatGPT 사용량에서 나갑니다. 작은 프로젝트를 Claude Code에서 한두 번씩 잰 값입니다.

| 한 일 | 시간 | API 가격으로 치면 |
|---|---|---|
| 작은 변경 리뷰하기 | 약 25초 | 약 $0.15 |
| 버그를 찾아 고치기 | 약 3분 30초 | 약 $1 |
| 작은 홈페이지 | 약 18분 | 약 $4 |
| 휴대폰 앱, 첫 질문부터 완성까지 | 약 15~35분 | 약 $10 |

[아끼려고 한 것](docs/guide.ko.md#아끼려고-한-것)

## 자주 묻는 질문

<details>
<summary><b>어디서 쓸 수 있나요?</b></summary>

Claude Code(터미널, Claude 데스크톱 앱의 Code 탭, VS Code 확장)와 Codex(CLI, 앱)에서 씁니다. VS Code용 Codex 확장은 아직 플러그인을 지원하지 않습니다. Codex 버전은 새로 나온 것이라 시험을 덜 했습니다. [Codex에서 시험한 것](docs/guide.ko.md#codex에서-쓰기)

</details>

<details>
<summary><b>저절로 시작되나요?</b></summary>

아니요. 새로 만들 것을 부탁하면 Claude가 uks를 쓸지 한 줄로 물을 수 있지만, 좋다고 하기 전에는 시작하지 않습니다. Codex에서는 모든 명령이 직접 부를 때만 실행됩니다.

</details>

<details>
<summary><b>에이전트들이 일하는 모습을 볼 수 있나요?</b></summary>

네. [작업방](https://github.com/jeong-seong/uks-room)은 원하는 사람만 까는 작은 창입니다. 에이전트 아홉이 캐릭터로 나와 누가 무슨 일을 하는지 보여 줍니다. uks가 첫 질문을 할 때 깔지 한 번 묻고, 안 깐다고 하면 다시 묻지 않습니다. 이 컴퓨터의 Claude Code에서만 되고, 클라우드와 Codex에서는 안 됩니다.

```
/plugin install uks-room@uks-agents
```

</details>

<details>
<summary><b>하다가 토큰이 떨어지면요?</b></summary>

조각이 끝날 때마다 어디까지 했고 다음이 무엇인지 `docs/plans/`에 적어 둡니다. 사용량이 다시 차면 새 대화에서 `/uks 이어서 해 줘`라고 하세요. 끝난 것은 다시 만들지 않습니다.

</details>

<details>
<summary><b>업데이트는 어떻게 하나요?</b></summary>

**저절로 되게 하기 (추천).** `/plugin`을 실행하고 Marketplaces 탭에서 `uks-agents`를 고른 다음 자동 업데이트를 켭니다. 한 번만 하면 됩니다. 새 버전은 뒤에서 받아 두었다가 다음 세션부터 쓰입니다. 프로젝트마다 처음으로 큰 작업을 마쳤을 때 uks가 한 번 묻기도 합니다. 좋다고 하면 `~/.claude/settings.json`에서 이 설정 하나만 켭니다.

**직접 하기.** 터미널에서 두 줄을 차례로 실행하고, 열려 있는 세션에서는 `/reload-plugins`를 실행합니다.

```
claude plugin marketplace update uks-agents
```

```
claude plugin update uks@uks-agents
```

Codex에서는 `codex plugin marketplace upgrade uks-agents`를 실행하고, `codex plugin add uks@uks-agents`를 다시 실행합니다.

</details>

<details>
<summary><b>어떻게 지우나요?</b></summary>

```
claude plugin uninstall uks@uks-agents
```

잠시만 끄려면 `claude plugin disable uks@uks-agents`, 다시 켜려면 `claude plugin enable uks@uks-agents`를 실행합니다. Codex에서는 `codex plugin remove uks@uks-agents`로 지웁니다.

</details>

<details>
<summary><b>잘 안 되면 어떻게 하나요?</b></summary>

- **명령이 없다고 나올 때:** `/reload-plugins`를 실행하거나 세션을 새로 엽니다. `claude plugin list`로 uks가 설치되어 켜져 있는지 볼 수 있습니다.
- **"화면은 확인하지 못했습니다"라고 나올 때:** Chrome이나 Edge를 찾지 못했거나, 브라우저를 켜도 된다는 허락을 받지 못한 것입니다. 브라우저가 다른 곳에 깔려 있으면 `CHROME_PATH`에 실행 파일 위치를 적습니다.
- **중간에 멈췄을 때:** 같은 말로 `/uks:make`를 다시 실행합니다. `docs/plans/`에 계획이 있으면 이어서 할지 묻습니다.
- **그 밖의 문제와 보안 문제:** [이슈](https://github.com/jeong-seong/uks-agents/issues)를 남겨 주세요. 누구나 볼 수 있으니 키와 개인정보는 빼고 적어 주세요. 보안 문제라면 자세한 내용 없이 찾았다고만 적어 주세요.

</details>

## 무엇을 실행하고, 보내고, 남기나

uks는 Claude나 Codex가 읽는 글과 작은 스크립트 몇 개입니다. 스크립트는 [`skills/make/scripts`](skills/make/scripts)에서 그대로 읽을 수 있습니다. 서버, 계정, MCP 서버가 없고, 만든 사람에게 가는 정보도 없습니다. 저절로 도는 훅은 하나이고 Claude Code에서만 됩니다. 긴 대화가 압축된 직후에, 그동안 내가 한 말과 정한 것을 Claude에게 다시 보여 줍니다.

- **실행:** 프로젝트에 있는 명령, 그리고 만든 것을 눌러 볼 빈 Chrome이나 Edge
- **보냄:** 적은 말과 읽은 파일은 평소처럼 Claude나 Codex로 갑니다. 조사할 때는 검색어가 나갑니다. 다른 AI에는 내가 좋다고 했을 때만 보냅니다.
- **남김:** 계획과 대화 기록은 프로젝트 안에, 화면 사진은 임시 폴더에 남습니다. 작업방을 깔지 물은 것의 답 하나는 `~/.claude/plugins/data`에 적어 둡니다. 사용자가 어떤 사람인지는 기록하지 않습니다.

[전체 목록](docs/guide.ko.md#무엇을-실행하고-보내고-남기나)

## 라이선스

[MIT](LICENSE). 만든 사람: jeong-seong
