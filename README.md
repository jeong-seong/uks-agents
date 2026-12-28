<p align="center">
  <img src="assets/logo.png" width="420" alt="uks">
</p>

<p align="center">English | <a href="README.ko.md">한국어</a></p>

<p align="center">
  <b>A plugin for Claude Code and Codex that talks your idea through, builds it, shows you, and checks that it really works.</b><br>
  Nine subagents split the work from research to run-check, and one of them writes. You make the decisions.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#commands">Commands</a> ·
  <a href="#how-a-task-runs">How a task runs</a> ·
  <a href="#the-nine-agents">The nine agents</a> ·
  <a href="#in-codex">Codex</a> ·
  <a href="#tokens">Tokens</a> ·
  <a href="#faq">FAQ</a>
</p>

Tell `/uks:make` what you want. It first discusses the idea with you the way someone who works in that field would, points out where it could go wrong, and suggests something better if it can. No code is written until you say yes.

Then it decides the small things on its own, builds, and **shows you the result before the final checks**. It is easier to say what you want when you can see it.

After that, different agents check the work. They read the code themselves and ignore any claim that it is fine. They run it even when the tests pass, and they look for screens and copy that could belong to any product. Whatever they could not check, they say so.

## Quick start

**1. Install it in Claude Code.** That is where the nine agents work. Run these two lines there, one after the other. If you use Codex, see [In Codex](#in-codex).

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

If it is something with a new screen, three first screens open side by side in your browser before anything is built. You press the one that feels right.

**4. Look and react.** Once it is built you see a screenshot or the real output, plus a short list of what uks decided without asking. Say what should be different and it is changed before the final checks.

## Commands

| You want to | Command |
|---|---|
| Hand over a feature, bug or small fix from start to finish | `/uks:make <what to build or fix>` |
| Ask for the most checking yourself | `/uks:make thorough <what to build>` |
| Research code or docs, or find a skill that fits | `/uks:scout <question>` |
| Get ideas before building | `/uks:idea <what to build>` |
| Find gaps in a plan | `/uks:plan-checker [plan file]` |
| Review the code you just changed | `/uks:reviewer` |
| Run it and see if it really works | `/uks:tester [what to check]` |
| Look for keys, personal data and security problems | `/uks:guard` |
| Find the cause of a bug | `/uks:debugger <symptom>` |
| Write a job application, a proposal, marketing copy, a README or a notice | `/uks:writer <what to write and your files>` |

You do not need to remember `thorough`. uks decides by itself how much checking the work needs and tells you in one line. An app people come back to, or anything with money or other people's data, is checked more. A single page or a quick try-out is checked once. If the work changes on the way, for example because payment comes in, it switches.

In Claude Code you can also just say what you want to build. If it is something new, Claude offers `/uks:make` in one line and starts it only after your yes. After a no it builds the normal way and does not ask again. The other eight run only when you type them. Every command except `/uks:make` and `/uks:writer` reports and changes nothing.

## How a task runs

| Kind of task | Agent calls | Order |
|---|---|---|
| New feature, checked more | 7 to 10 | scout and idea at the same time, **you approve**, plan-checker. What fits into one file and is only for you, uks builds itself. Bigger work, money, other people's data, or anything you called `thorough` yourself goes to maker piece by piece with a reviewer after each. reviewer, tester and guard check it together, and **you look at it** |
| New feature | 2 to 8 | (scout), (idea), **you approve**, (plan-checker), uks builds it or (maker) builds it piece by piece, **you look at it**, then reviewer, (tester) and (guard) together |
| Bug | 2 to 4 | (debugger), **you approve**, maker, then reviewer and (tester) together |
| Small work | 1 to 2 | **you approve**, uks builds it in the conversation, then reviewer and (guard) together |

Agents in brackets are called only when the task needs them. `maker` comes in when the work has several pieces, `debugger` when the cause is not clear after one reading, `tester` when there is a program or a screen to switch on, and `guard` for logins, payments, keys and input from strangers. The counts assume nothing needs fixing. Each round of fixes adds calls.

<details>
<summary>What you do at each step of a new feature</summary>

1. **Safety question.** Only when something new keeps things about other people, is opened by others, or takes money or bookings. You say who may see it. For something only you use, there is no question.
2. **Research.** uks reads the related code. `scout` joins in when something has to be looked up or the project is large. You do nothing, unless there are unsaved changes or an unfinished plan to ask about.
3. **Idea discussion.** If it is still open what to build, `idea` brings three to five different directions. You give your opinion and pick one, mix them, or drop them all.
4. **Decisions.** You are asked only about things that are hard to change later, such as money, permissions and stored data. The last question is a short list of what uks has guessed about you, so you can point at the ones that are wrong.
5. **Three first screens.** For a new screen, three real first screens open side by side in your browser. They differ in what you meet first and how you use it, not only in colour. Press one, or type its number in the chat. Then you say yes to a short summary.
6. **Plan check.** For larger or riskier work, `plan-checker` looks for gaps and contradictions in the plan file in `docs/plans/`.
7. **Building.** Work of one piece is built right in the conversation. Larger work goes to `maker`, one piece at a time. Where there is behaviour to test, it starts from a failing test.
8. **Show and ask.** You see the result and what was decided without asking. Say what to change, as often as you like.
9. **Checks.** `reviewer` reads the changes. If there is something to switch on, `tester` runs it at the same time. Must-fix problems are fixed, and risky fixes are checked again.
10. **Wrap-up.** You get a list of what was built, what was checked and what could not be checked. You decide whether to commit.

</details>

What it will not do:

- Write code before you approve
- Pass its own work: an agent that did not write it always checks it, even for small work
- Let the agents that check the work edit it
- Commit without asking, or push, merge and deploy at all
- Keep fixing the same problem forever. After two failed rounds it looks for the cause, and if that fails too it asks you

## Safety first

Who can see something, and what it keeps about people, is hard to change once it is built. So when something new keeps things about other people, is opened by others, or takes money or bookings, uks asks about that before it talks about ideas. It is one question in everyday words, and you do not need to know anything about security to answer it.

This is what came back in a test when we asked for a booking page for a hair salon, shortened and translated.

> **Me:** Make a page where customers of our salon book on their phone. It should take a name and a phone number.
>
> **uks:** Over time, names, phone numbers and who comes when will all be in one place. Who should be able to see that list?
>
> 1. **Only the owner (recommended).** The fewer people see the numbers, the less can leak.
> 2. **The owner and the staff**
> 3. **Customers can see their own booking too**
>
> I would leave out birthdays and addresses on purpose.

The answer goes into the plan, and `guard` checks at the end that it was built that way. There is no question for a page that only shows things, an app only you use, or a small fix.

## Discussing ideas

If it is still open what to build, uks talks it through with you, round by round:

1. It starts with something from today: "there is a thing lately where ...", with the source.
2. It puts three to five alternatives next to each other, with what is good about each and where it usually fails.
3. It asks one question. Your answer shapes the next round, which is narrower than the last.

This goes on until you say "that one". You can mix ideas, drop them all or say "you decide" at any time. `/uks:idea` starts with this part. Below the first ideas it names the skills that fit. When you have picked, it goes straight on with the steps of `/uks:make`, without another command and without asking again what is already settled. Before it builds anything, it shows you what it will be and waits for your yes. If you only want ideas, say so and it stops there.

uks looks at the idea as two or three people from that field would and argues it through with you. For a phone game, that is a game designer and a mobile developer.

In one test we asked for a café stamp card app and proposed something with a hole in it on purpose. The answer is shortened and translated.

> **Me:** Let customers scan a QR code at the counter and get the stamp right away. No login.
>
> **uks:** Keep the customer scanning, and keep it free of logins. But a photo of that QR code works from home too, so people could collect a free drink without buying anything. What if the scan shows up on the shop's screen and a member of staff taps once to confirm it?

What people in that field always check goes into the plan, so the building and checking agents work from the same list. For subscription refunds, one item was "cancelling twice at the same moment pays out once".

## Up to date, not from memory

Before planning something new for people to use, uks looks up what has changed in the last 12 months: what people expect from this kind of product, what good recent ones do, and which tools are current. Every trend comes with a date, a source and a verdict on whether it fits your users. The ideas build on the ones that fit. The rest are left out, even if everyone is talking about them.

It also reads what people say about the products they use today: reviews in the App Store and on Google Play, comments, and posts by people who really used them. It looks for complaints that several people share, counts them, and brings at least one idea that answers one. Sites that do not allow it, such as Reddit and Instagram, are left alone. If you paste a post from there, uks works with it. When a page that matters shows its text only in a real browser, uks asks whether it may open that one page in yours. It signs in nowhere.

## Skills for the job

While planning, uks recommends one to three skills that suit what you are building and says why. It compares the ones you already have with what is on GitHub today, both the popular ones and the recently updated ones, and opens each `SKILL.md` to see what it really does. You get the link, the star count, the last update and the reason it came out on top. It also shows how many people installed each one and whether an automatic security check raised a warning.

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

## When you need a text, not code

`/uks:writer` writes texts that have to work on their reader: a job application, a proposal, a plan for your boss, marketing copy, a README, a notice. Give it your notes, or earlier texts as `.docx`, `.hwpx`, PDF or plain text.

```
/uks:writer answer the questions in questions.md for this job, 500 characters each. My earlier letters are in old.docx
```

1. It works out what each question really asks and which of your experiences answers it best.
2. For a job application, two `scout` agents research the employer at the same time. One collects the posting, the job description, what the employer looks for, and what it said at recruiting events. The other collects its main services, what it did in the last year and what is hard for it now, each with source and date. You keep the file, so it also helps before the interview. Your name and your history never go into a search.
3. `writer` writes. A second `writer` that has not seen how it was made reads the text like the person who will receive it, and compares every sentence with your notes.
4. A small program counts the characters and points out numbers that are not in your notes.

Each kind of text has its own way of being written.

| Text | What it looks after |
|---|---|
| Job application | A different answer for each question, research on the employer, using the full length |
| Proposal or plan | The decision you ask for comes first, one answer to each worry of the person deciding, one page |
| Marketing copy | What only this shop can say, conditions next to the offer, no claims without proof |

What is missing stays a visible blank instead of being made up. At the end you get the text, what you still have to check yourself, and the questions the reader will probably ask. It stays out of the way while you build: `/uks:make` does not call it.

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
- `/uks:make` took "add due dates to the todo list" from start to finish, and all its tests passed.
- In a harder set with faults we had planted, `reviewer` found all six in about 25 seconds, `guard` found both security holes in about 20 seconds, and `debugger` found both causes in about 30 seconds.

## The nine agents

| Agent | Does | Does not |
|---|---|---|
| `scout` | Reads code and docs, searches the web when needed, separates what it confirmed from what it guessed | Install the skills it finds |
| `idea` | Brings three to five different directions, looks up what is current, says why each could work and where it usually fails | Build anything |
| `plan-checker` | Finds gaps, extras and contradictions in the plan file | Comment on wording or taste |
| `maker` | Builds one approved piece or fixes listed problems, and tests it | Touch code outside its piece, loosen tests, commit |
| `reviewer` | Reads the changes against the plan, looks for bugs and the AI look | Edit code or rerun tests |
| `tester` | Uses the result the way a person would. Opens it in a real browser, taps, types wrong things, closes it, opens it again, and looks at the screen | Deploy, pay, send messages or touch production data |
| `guard` | Looks for keys, personal data and unsafe input handling in the changes | Repeat a key in its answer or try it out |
| `debugger` | Reproduces the bug and finds the cause with evidence | Fix it, or call a guess the cause |
| `writer` | Writes a text for one particular reader from the facts you gave, or reads a finished text as that reader | Make up a fact, a reason or a feeling |

Only `maker` and `writer` have file editing tools. `writer` uses them for the text it was asked for. `scout`, `reviewer`, `tester`, `guard` and `debugger` can use the shell, and only their instructions stop them from changing files with it.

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

All nine commands are there, with the same instructions and the same nine roles. Codex runs the agents on your ChatGPT usage and picks the models from its own list. The Codex version is new. So far it has been tried on small tasks (a bug fix, a code review, a skill recommendation and several texts) and on one whole app. How good the results are has only been measured in Claude Code.

To look at the screen of what it built, uks opens a separate Chrome or Edge for testing. Codex's sandbox does not let pages open in it, so Codex asks for your permission to run that step outside the sandbox. If you say no, the rest goes on and the result says that the screen was not checked.

## Tokens

Every agent call uses tokens from your own Claude usage. Each row below was measured once or twice in a small project, while version 0.3.0 was being made. Token counts include tokens read back from cache. Those are much cheaper, so cost does not rise in step with the count. Large projects and many installed skills cost more.

| Task | Agent calls | Time | Tokens | At API prices |
|---|---|---|---|---|
| Review a small change | 1 | about 25 s | about 60,000 | about $0.15 |
| Monthly subscription payments: four functions with tests | 1 | about 2 min | about 440,000 | about $0.7 |
| Find and fix a stock bug, saved data included | 1 | about 3.5 min | about 780,000 | about $1.0 |
| Marketing copy for a small shop | 0 to 1 | about 1.5 min | about 430,000 | about $0.6 |
| A one-page proposal | 2 | about 3 min | about 700,000 | about $1.1 |
| A job application, employer research included | 4 | about 5 min | about 2,000,000 | about $2.1 |
| A phone app you come back to, from the first question to the finished app | 5 to 10 | about 20 to 35 min | about 4,700,000 or more | about $6 to $10 |

### How uks keeps it down

| Model | Used for |
|---|---|
| Sonnet | `scout`, `plan-checker`, `tester`, `guard`, and `maker` when the change is easy |
| The model you are using | `idea`, `reviewer`, `debugger`, `writer`, and `maker` for everything else |

Each agent also starts without the tools and skill lists it does not need, and gets only the information for its job. `tester` lists what to try first, runs that and stops. Whatever it did not get to is reported as not checked. If you want to spend less, call a single agent such as `/uks:reviewer`.

Changes that touch login, permissions, payment, passwords or keys get an extra `guard` call, even when they are small. A new feature with `thorough` takes 7 to 10 calls. It does not build more than the normal way, it has more eyes on the same thing. `/uks:writer` takes 4 for a job application (two for the employer, one to write, one to read), 2 for a proposal and up to 2 for marketing copy. A text of a few lines takes none.

## FAQ

### Where does it work?

In Claude Code (the terminal, the Code tab of the Claude desktop app, the VS Code extension) and in Codex.

### Does anything start by itself?

No. When you ask Claude for something new to be built, it may offer uks in one line, and nothing starts before you say yes. For small fixes, questions and texts it does not offer. In Codex all nine commands wait until you type them.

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

- Screens are checked in the Chrome or Edge on your computer. There is nothing to install, not even Node. Without one of the two browsers, the report says the screen was not checked. The way without Node has been tried on Windows, but not yet on a Mac or on Linux.
- For YouTube, `scout` reads subtitles, and only if `yt-dlp` is installed. It cannot watch the video.
- A clean result from `guard` does not mean the code is secure. It does not replace a security audit.
- The AI look check does not detect who made something, and passing it does not make a design good.
- Read a recommended skill before you install it. It contains instructions written by someone else.

## License

[MIT](LICENSE). Made by jeong-seong.
