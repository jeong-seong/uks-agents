<p align="center">
  <img src="assets/logo.png" width="340" alt="uks">
</p>

<p align="center">
  <b>Say it in one line. uks asks for what is missing, builds it, and checks that it really works.</b><br>
  A plugin for Claude Code and Codex. Nine subagents do the work, you make the decisions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjeong-seong%2Fuks-agents%2Fmain%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=111111&style=flat-square" alt="Version">
  <img src="https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex-111111?style=flat-square" alt="Works with Claude Code and Codex">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">English | <a href="README.ko.md">한국어</a></p>

<p align="center">
  <img src="assets/one-line.png" width="820" alt="You type: /uks a game for my daughter's birthday. uks asks who plays, what must never happen and what you can give. Then you approve a brief: one link on the living room tablet, one tap and you are in, the dog is the hero, a jump still counts a tenth of a second after the edge, the first garden complete with sound.">
</p>

<p align="center"><sub>An example written to show the idea.</sub></p>

## Install

**Claude Code**

```
/plugin marketplace add jeong-seong/uks-agents
```

```
/plugin install uks@uks-agents
```

**Codex** (in a terminal, for the CLI and the app)

```
codex plugin marketplace add jeong-seong/uks-agents
```

```
codex plugin add uks@uks-agents
```

Then say what you want in your project folder. In Codex, type `$uks:make` instead of `/uks`.

```
/uks add due dates to the todo list
```

## How it works

1. **It asks.** You press numbers in short surveys. What an expert would know, uks looks up instead of asking you.
2. **It shows.** For a new screen, three first screens open in your browser. Press the one that feels right.
3. **You say yes.** No code is written before that.
4. **It builds and shows you the result.** Say what should be different, as often as you like.
5. **Others check it.** Agents that did not build it read the code and, where it matters, run it and look for leaked keys. What they could not check, they say.

It goes the same way for a website, an app, a game, slides, a spreadsheet or a proposal. Big work starts with one finished part. [More in the guide](docs/guide.md)

## It argues with you

We asked for a café stamp card app and proposed something with a hole in it on purpose. This is the answer, shortened and translated.

> **Me:** Let customers scan a QR code at the counter and get the stamp right away. No login.
>
> **uks:** Keep the customer scanning, and keep it free of logins. But a photo of that QR code works from home too, so people could collect a free drink without buying anything. What if the scan shows up on the shop's screen and a member of staff taps once to confirm it?

## Commands

**`/uks` and your own words are enough.** It works out what to do. If you want one part only, call it by name.

| Command | What it does |
|---|---|
| `/uks:make` | Takes a feature, a bug or a small fix from start to finish |
| `/uks:idea` | Brings three to five ideas before you build |
| `/uks:scout` | Researches code and docs, or finds a skill that fits |
| `/uks:plan-checker` | Finds gaps in a plan |
| `/uks:reviewer` | Reviews the code you just changed |
| `/uks:tester` | Runs it and sees if it really works |
| `/uks:guard` | Looks for keys, personal data and security problems |
| `/uks:debugger` | Finds the cause of a bug |
| `/uks:writer` | Writes a job application, a proposal, marketing copy or a README |

Apart from `make`, each is a subagent of its own. The ninth is `maker`, which builds when `/uks:make` calls it.

## What it will not do

- Write code before you approve
- Pass its own work: an agent that did not write it always checks it
- Commit without asking, or push, merge and deploy at all
- Delete or overwrite what was there before without asking first

## Test results

| 6 of 6 | 2 of 2 | 2 of 2 | 3 passing tests |
|:---:|:---:|:---:|:---:|
| planted bugs found by `reviewer` | security holes found by `guard` | bug causes found by `debugger` | and a program that quits at once: `tester` caught it |

These are small test programs with earlier versions, mostly one run each, so they are no promise for your project. The same website built once with 0.3.3 and once with 0.4.0 scored 67.2 and 72.5 out of 100. [All results, weak spots included](docs/guide.md#test-results)

## Time and tokens

uks uses your own Claude or ChatGPT allowance. Measured once or twice each in small projects, in Claude Code:

| Task | Time | At API prices |
|---|---|---|
| Review a small change | about 25 s | about $0.15 |
| Find and fix a bug | about 3.5 min | about $1 |
| A small website | about 18 min | about $4 |
| A phone app, from the first question to the finished app | about 15 to 35 min | about $10 |

[How uks keeps it down](docs/guide.md#how-uks-keeps-it-down)

## FAQ

<details>
<summary><b>Where does it work?</b></summary>

In Claude Code (the terminal, the Code tab of the Claude desktop app, the VS Code extension) and in Codex (the CLI and the app). The Codex extension for VS Code does not support plugins yet. The Codex version is new and has been tried less. [What was tried in Codex](docs/guide.md#in-codex)

</details>

<details>
<summary><b>Does anything start by itself?</b></summary>

No. When you ask Claude for something new to be built, it may offer uks in one line, and nothing starts before you say yes. In Codex every command waits until you type it.

</details>

<details>
<summary><b>Can I watch the agents at work?</b></summary>

Yes. The [workroom](https://github.com/jeong-seong/uks-room) is a small window for those who want it. The nine agents appear as characters, and you see who is working on what. uks asks once, with its first question, whether to install it, and never again after a no. It works in Claude Code on your own computer, not in the cloud or in Codex. The text in the window is in Korean.

```
/plugin install uks-room@uks-agents
```

</details>

<details>
<summary><b>What if my tokens run out halfway?</b></summary>

After every part, uks writes into `docs/plans/` what is finished and what comes next. When your allowance is back, open a new conversation and type `/uks go on`. What is finished is not built again.

</details>

<details>
<summary><b>Which language does it speak?</b></summary>

The agents answer in the language you use. The prompts themselves are in English.

</details>

<details>
<summary><b>How do I update?</b></summary>

**By itself (recommended).** Run `/plugin`, open the Marketplaces tab, select `uks-agents` and turn on auto-update. You do this once. New versions are fetched in the background and used from the next session on. uks also asks you about it once in each project, after its first bigger piece of work there. After a yes it switches on this one setting in `~/.claude/settings.json`.

**By hand.** Run these in a terminal, one after the other, and then `/reload-plugins` in a session that is already open.

```
claude plugin marketplace update uks-agents
```

```
claude plugin update uks@uks-agents
```

In Codex, run `codex plugin marketplace upgrade uks-agents`, then `codex plugin add uks@uks-agents` again.

</details>

<details>
<summary><b>How do I remove it?</b></summary>

```
claude plugin uninstall uks@uks-agents
```

To switch it off for a while, use `claude plugin disable uks@uks-agents`, and `enable` to bring it back. In Codex, use `codex plugin remove uks@uks-agents`.

</details>

<details>
<summary><b>Something does not work. What can I do?</b></summary>

- **A command is not found.** Run `/reload-plugins`, or start a new session. `claude plugin list` shows whether uks is installed and switched on.
- **"The screen was not checked."** uks found no Chrome or Edge, or it was not allowed to start one. If the browser is in an unusual place, set `CHROME_PATH` to its program file.
- **It stops halfway.** Run `/uks:make` again with the same task. If there is a plan in `docs/plans/`, it asks whether to go on from there.
- **Anything else, and security problems too:** open an [issue](https://github.com/jeong-seong/uks-agents/issues). Leave out keys and personal data, because everyone can read it. For a security problem, write only that you found one, without the details.

</details>

## What it runs, sends and keeps

uks is text that Claude or Codex reads, plus a few small scripts you can read in [`skills/make/scripts`](skills/make/scripts). It has no server, no account and no MCP server, and its author receives nothing from you. One hook runs by itself, in Claude Code only: right after a long conversation was shortened, it shows Claude again what you said and decided since the last time.

- **Runs** your project's own commands, and a separate, empty Chrome or Edge to press through what was built.
- **Sends** what you type and the files it reads to Claude or Codex, as always, and search words when it researches. Another AI gets something only after you say yes.
- **Keeps** the plan and a record of the conversation in your project, and pictures in your temporary folder. Your one answer about the workroom stays in `~/.claude/plugins/data`. It keeps no profile of you.

[The full list](docs/guide.md#what-it-runs-sends-and-keeps)

## License

[MIT](LICENSE). Made by jeong-seong.
