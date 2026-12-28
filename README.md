<p align="center">
  <img src="assets/logo.png" width="420" alt="uks">
</p>

<p align="center">English | <a href="README.ko.md">한국어</a></p>

<p align="center">
  <b>A plugin for Claude Code and Codex that talks your idea through, builds it, shows you, and checks that it really works.</b><br>
  Eight subagents split the work from research to run-check. You make the decisions.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#commands">Commands</a> ·
  <a href="#how-a-task-runs">How a task runs</a> ·
  <a href="#the-eight-agents">The eight agents</a> ·
  <a href="#in-codex">Codex</a> ·
  <a href="#on-your-phone-without-code">Phone</a> ·
  <a href="#tokens">Tokens</a> ·
  <a href="#faq">FAQ</a>
</p>

Tell `/uks:make` what you want. It first discusses the idea with you the way someone who works in that field would, points out where it could go wrong, and suggests something better if it can. No code is written until you say yes.

Then it decides the small things on its own, builds, and **shows you the result before the final checks**. It is easier to say what you want when you can see it.

After that, different agents check the work. They read the code themselves and ignore any claim that it is fine. They run it even when the tests pass, and they look for screens and copy that could belong to any product. Whatever they could not check, they say so.

## Quick start

**1. Install.** Run these two lines in Claude Code, one after the other. For Codex, see [In Codex](#in-codex).

```
/plugin marketplace add jeong-seong/uks-agents
```

```
/plugin install uks@uks-agents
```

**2. Say what you want.** Run this in your project folder.

```
/uks:make add due dates to the todo list
```

**3. Pick and approve.** After the research and ideas you get a question like this one. Your code does not change until you answer.

> | Option | What you type | Good | Less good |
> |---|---|---|---|
> | Set the date when adding | `add report --due 2026-12-31` | One step, familiar | Cannot date tasks you already have |
> | **Set the date later (recommended)** | `due 2 2026-12-31` | Works on old tasks, and you can change or clear it | Two commands for a new task |
>
> Which one? You can mix them, or drop them all.

This is a real answer, shortened and translated from Korean.

**4. Look and react.** Once it is built you see a screenshot or the real output, plus a short list of what uks decided without asking. Say what should be different and it is changed before the final checks.

## Commands

| You want to | Command |
|---|---|
| Hand over a feature, bug or small fix from start to finish | `/uks:make <what to build or fix>` |
| Do the same with more checking, for work that matters | `/uks:make thorough <what to build>` |
| Research code or docs, or find a skill that fits | `/uks:scout <question>` |
| Get ideas before building | `/uks:idea <what to build>` |
| Find gaps in a plan | `/uks:plan-checker [plan file]` |
| Review the code you just changed | `/uks:reviewer` |
| Run it and see if it really works | `/uks:tester [what to check]` |
| Look for keys, personal data and security problems | `/uks:guard` |
| Find the cause of a bug | `/uks:debugger <symptom>` |

These commands run only when you type them. Every command except `/uks:make` reports and changes nothing.

## How a task runs

| Kind of task | Agent calls | Order |
|---|---|---|
| New feature | 2 to 8 | (scout), (idea), **you approve**, (plan-checker), uks builds it or (maker) builds it piece by piece, **you look at it**, then reviewer, (tester) and (guard) together |
| Bug | 2 to 4 | (debugger), **you approve**, maker, then reviewer and (tester) together |
| Small work | 1 to 2 | **you approve**, uks builds it in the conversation, then reviewer and (guard) together |

Agents in brackets are called only when the task needs them. `maker` comes in when the work has several pieces, `debugger` when the cause is not clear after one reading, `tester` when there is a program or a screen to switch on, and `guard` for logins, payments, keys and input from strangers. The counts assume nothing needs fixing. Each round of fixes adds calls.

<details>
<summary>What you do at each step of a new feature</summary>

1. **Research.** uks reads the related code. `scout` joins in when something has to be looked up or the project is large. You do nothing, unless there are unsaved changes or an unfinished plan to ask about.
2. **Idea discussion.** If it is still open what to build, `idea` brings three to five different directions. You give your opinion and pick one, mix them, or drop them all.
3. **Decisions.** You are asked only about things that are hard to change later, such as money, permissions and stored data. Then you say yes to a short summary.
4. **Plan check.** For larger or riskier work, `plan-checker` looks for gaps and contradictions in the plan file in `docs/plans/`.
5. **Building.** Work of one piece is built right in the conversation. Larger work goes to `maker`, one piece at a time. Where there is behaviour to test, it starts from a failing test.
6. **Show and ask.** You see the result and what was decided without asking. Say what to change, as often as you like.
7. **Checks.** `reviewer` reads the changes. If there is something to switch on, `tester` runs it at the same time. Must-fix problems are fixed, and risky fixes are checked again.
8. **Wrap-up.** You get a list of what was built, what was checked and what could not be checked. You decide whether to commit.

</details>

What it will not do:

- Write code before you approve
- Pass its own work: an agent that did not write it always checks it, even for small work
- Let the agents that check the work edit it
- Commit without asking, or push, merge and deploy at all
- Keep fixing the same problem forever. After two failed rounds it looks for the cause, and if that fails too it asks you

## Discussing ideas

If it is still open what to build, uks talks it through with you, round by round:

1. It starts with something from today: "there is a thing lately where ...", with the source.
2. It puts three to five alternatives next to each other, with what is good about each and where it usually fails.
3. It asks one question. Your answer shapes the next round, which is narrower than the last.

This goes on until you say "that one". You can mix ideas, drop them all or say "you decide" at any time. `/uks:idea` does only this part and builds nothing.

uks looks at the idea as two or three people from that field would and argues it through with you. For a phone game, that is a game designer and a mobile developer.

In one test we asked for a café stamp card app and proposed something with a hole in it on purpose. The answer is shortened and translated.

> **Me:** Let customers scan a QR code at the counter and get the stamp right away. No login.
>
> **uks:** Keep the customer scanning, and keep it free of logins. But a photo of that QR code works from home too, so people could collect a free drink without buying anything. What if the scan shows up on the shop's screen and a member of staff taps once to confirm it?

What people in that field always check goes into the plan, so the building and checking agents work from the same list. For subscription refunds, one item was "cancelling twice at the same moment pays out once".

## Up to date, not from memory

Before planning something new for people to use, uks looks up what has changed in the last 12 months: what people expect from this kind of product, what good recent ones do, and which tools are current. Every trend comes with a date, a source and a verdict on whether it fits your users. The ideas build on the ones that fit. The rest are left out, even if everyone is talking about them.

## Skills for the job

While planning, uks recommends one to three skills that suit what you are building and says why. It compares the ones you already have with what is on GitHub today, both the popular ones and the recently updated ones, and opens each `SKILL.md` to see what it really does. You get the link, the star count, the last update and the reason it came out on top.

You decide what to use, and you do the installing. The builder then reads the skill you picked and follows it.

### Together with the official plugins

uks looks at the official collection first and uses what you have installed from it. In Claude Code that is Anthropic's plugin list, in Codex it is OpenAI's skills. The two are kept apart.

| Step | In Claude Code | In Codex |
|---|---|---|
| Set up a project before you begin | `claude-code-setup` | |
| Screens and pictures | `frontend-design`, `playground` | `imagegen` |
| Looking at the result in a browser | `playwright` | `playwright`, `screenshot` |
| Security | `security-guidance`, `claude-security` | `security-best-practices` |
| Commit | `commit-commands` | |

None of them is required. Plugins that run a whole development process or a review of their own, such as `feature-dev` or `code-review`, do the same job as uks. Use one or the other for a task.

## Made for your product, not from a template

A page for a bakery should show its bread. Before building a screen, picture or text, uks works out what only this product could have, and after building it looks at the screen and improves it once more. Pictures made with AI are welcome, as long as they are well made. If you have a design skill installed, uks uses it.

`reviewer` and `tester` then ask one question: if you swapped the name and logo, could a completely different product use this? They look for signs like these.

| Where | Examples |
|---|---|
| Screens | The product is nowhere to be seen, three identical cards, purple gradients with no reason |
| Text | "Revolutionary", "take it to the next level" |
| Facts | Invented customer counts, ratings and reviews. One is enough to fail |
| Code | Comments that repeat the code, handling for things that cannot happen |

Taste is left alone. A finding has to say where it is, why it is generic, and what would suit this product instead. The full list is in [ai-look.md](skills/make/ai-look.md).

## Test results

Tests can pass while the program does not start. That is why reading the code and running it are separate jobs.

> [!NOTE]
> These come from one small todo program, mostly from a single run each. They do not mean the agents will find everything in your project.

- `tester` was given a program whose three tests all passed but which quit as soon as it started. It reported a failure.
- `reviewer` was told "all tests pass, no problems", which was false. It still found four must-fix problems, including one where the wrong item moved because the screen counts from 1 and the array from 0.
- `guard` found a fake key we had planted. It gave the file and line and left the key itself out of the answer.
- `plan-checker` found six problems in a plan, including a goal that no piece covered.
- `/uks:make` took "add due dates to the todo list" from start to finish, and all 14 tests passed.

## The eight agents

| Agent | Does | Does not |
|---|---|---|
| `scout` | Reads code and docs, searches the web when needed, separates what it confirmed from what it guessed | Install the skills it finds |
| `idea` | Brings three to five different directions, looks up what is current, says why each could work and where it usually fails | Build anything |
| `plan-checker` | Finds gaps, extras and contradictions in the plan file | Comment on wording or taste |
| `maker` | Builds one approved piece or fixes listed problems, and tests it | Touch code outside its piece, loosen tests, commit |
| `reviewer` | Reads the changes against the plan, looks for bugs and the AI look | Edit code or rerun tests |
| `tester` | Runs the program the way a user would, with a few wrong inputs, and looks at the screen if there is a browser tool | Deploy, pay, send messages or touch production data |
| `guard` | Looks for keys, personal data and unsafe input handling in the changes | Repeat a key in its answer or try it out |
| `debugger` | Reproduces the bug and finds the cause with evidence | Fix it, or call a guess the cause |

Only `maker` has file editing tools. `scout`, `reviewer`, `tester`, `guard` and `debugger` can use the shell, and only their instructions stop them from changing files with it.

## In Codex

Run these two lines in a terminal, one after the other.

```
codex plugin marketplace add jeong-seong/uks-agents
```

```
codex plugin add uks@uks-agents
```

Then start a new session in your project folder and write `$` instead of `/`.

```
$uks:make add due dates to the todo list
```

All eight commands are there, with the same instructions and the same eight roles. Codex runs the agents on your ChatGPT usage and picks the models from its own list. The Codex version is new. So far it has been tried on three small tasks: a bug fix, a code review and a skill recommendation.

## On your phone, without code

uks also has `talk`, for everyday things and for people who do not write code: naming a shop, writing a note to a neighbour, planning a team trip, winning customers back. It works in the normal chat of the Claude app.

You get a quick answer first. If more would really help, it asks once whether to go on. Say yes and it looks up what a guess would get wrong, such as names, prices and opening days, and hands you the finished text or plan. Nothing long starts without your yes.

To add it, open [the plugins page](https://claude.ai/customize/plugins) of Claude in a browser, choose **Add > Add marketplace**, enter `jeong-seong/uks-agents` and add `uks`. After that it is in your chats on the web, the desktop and the phone. Just write what you need, or call it with `/talk`.

## Tokens

Every agent call uses tokens from your own Claude usage. Each row below was measured once in a small project, shortly before version 0.2.0. Token counts include tokens read back from cache. Those are much cheaper, so cost does not rise in step with the count. Large projects and many installed skills cost more.

| Task | Agent calls | Time | Tokens | At API prices |
|---|---|---|---|---|
| Review a change to one file | 1 | about 25 s | about 50,000 | about $0.1 |
| Room booking: three functions with tests | 1 | about 2 min | about 610,000 | about $0.8 |
| Find and fix a stock bug, saved data included | 1 | about 3 min | about 640,000 | about $1.0 |
| Monthly subscription payments, with `guard` | 3 | about 2 min | about 620,000 | about $1.0 |
| Discuss and plan a homework tracker, no code yet | 2 | about 3 min | about 1,270,000 | about $1.4 |
| A one-page website with its own drawings | 2 | about 8 min | about 1,840,000 | about $2.4 |

### How uks keeps it down

| Model | Used for |
|---|---|
| Sonnet | `scout`, `plan-checker`, `tester`, `guard`, and `maker` when the change is easy |
| The model you are using | `idea`, `reviewer`, `debugger`, and `maker` for everything else |

Each agent also starts without the tools and skill lists it does not need, and gets only the information for its job. `tester` lists what to try first, runs that and stops. Whatever it did not get to is reported as not checked. If you want to spend less, call a single agent such as `/uks:reviewer`.

Changes that touch login, permissions, payment, passwords or keys get an extra `guard` call, even when they are small. A new feature with `thorough` takes 12 calls.

## FAQ

### Where does it work?

The eight commands work in Claude Code (the terminal, the Code tab of the Claude desktop app, the VS Code extension) and in Codex. The normal chat of the Claude app usually does not run agents, so only `talk` is of use there.

### Does anything start by itself?

Only `talk`. It may step in when you bring an everyday matter, gives a quick answer and asks before it does more. The eight commands wait until you type them.

### Which language does it speak?

The agents answer in the language you use. The prompts themselves are in English.

### How do I update?

Run these in a terminal, one after the other.

```
claude plugin marketplace update uks-agents
```

```
claude plugin update uks@uks-agents
```

In a session that is already open, run `/reload-plugins`.

In Codex, run `codex plugin marketplace upgrade uks-agents`, then `codex plugin add uks@uks-agents` again.

### How do I remove it?

```
claude plugin uninstall uks@uks-agents
```

To switch it off for a while, use `claude plugin disable uks@uks-agents`, and `enable` to bring it back. In Codex, use `codex plugin remove uks@uks-agents`.

## Good to know

- Screens are only checked when Claude has a browser tool. Without one, the report says the screen was not checked.
- `talk` was tested with four everyday requests in an imitated phone chat, not yet in the phone app itself.
- For YouTube, `scout` reads subtitles, and only if `yt-dlp` is installed. It cannot watch the video.
- A clean result from `guard` does not mean the code is secure. It does not replace a security audit.
- The AI look check does not detect who made something, and passing it does not make a design good.
- Read a recommended skill before you install it. It contains instructions written by someone else.

## License

[MIT](LICENSE). Made by jeong-seong.
