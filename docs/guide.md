# uks guide

English | [한국어](guide.ko.md) · [Back to the README](../README.md)

The README shows how to start. This page has the details.

- [From one line to a full brief](#from-one-line-to-a-full-brief)
- [More about the commands](#more-about-the-commands)
- [How a task runs](#how-a-task-runs)
- [Looking over something finished](#looking-over-something-finished)
- [Safety first](#safety-first)
- [Discussing ideas](#discussing-ideas)
- [Up to date, not from memory](#up-to-date-not-from-memory)
- [Skills for the job](#skills-for-the-job)
- [When you need a text, not code](#when-you-need-a-text-not-code)
- [Made for your product, not from a template](#made-for-your-product-not-from-a-template)
- [The nine agents](#the-nine-agents)
- [Test results](#test-results)
- [In Codex](#in-codex)
- [Tokens](#tokens)
- [What it runs, sends and keeps](#what-it-runs-sends-and-keeps)
- [Good to know](#good-to-know)

## From one line to a full brief

The same AI gives very different results, and the reason is usually the same: **how much it was told.** Whatever you leave out gets filled with the most common answer, and the result looks like something you have seen before. People with experience hand over a full page. People who are new to it do not know what belongs on that page.

uks writes that page for you. You say what comes to mind and press answers.

1. **Pour it out.** Say everything in your head, in any order. Dictate it if you like. If you change your mind, the last word counts. Show what is hard to say with a photo, a sketch or a link.
2. **Two or three short surveys,** up to four questions each. First come questions about how it goes in your life: two rounds for something you will come back to, such as an app, and one for something people look at or read, such as a website or slides. Then comes the level you want. You see two or three real examples and say which comes closest, what it must never be, what you can give, and how far to go today. What you have said already is not asked again.
3. **uks fills in the expert's part.** The names of the methods in that field, the numbers people work with and the mistakes beginners make are looked up, not asked.
4. **You pick and say yes.** You choose one of three first screens and the skills to use, then you see the short brief and approve it. Whatever is missing or wrong is corrected here.

"I want a game for my daughter's birthday" turns into something like this. It is an example written to show the idea.

> - **In the end:** one link on the tablet in the living room. Eight children take turns, 60 to 90 seconds each.
> - **The bar:** one tap and you are in. It bounces like a rubber ball.
> - **Thrown away:** anything that has to be read first, and an ending that makes a child cry.
> - **The craft:** a jump still counts a tenth of a second after the edge. The speed is the same on every screen.
> - **Material:** six photos of the dog, who is the hero, and her own drawing as the sky.
> - **This time:** the first garden, complete with sound. Then the beach and the night.
> - **Free hand:** the enemies, the music, and one surprise for the birthday child.
> - **Proof:** played from start to end by someone who was told nothing.

### Four stops where it waits for you

When something new is made, or something you have is made better, you first pick one of three to five ideas that go in different directions. Then uks asks at four points and goes on only after your answer.

| Stop | What you decide |
|---|---|
| 1. Your life | Who uses it, and what really happens around it |
| 2. The level | The closest example, what it must never be, what you can give and which tools to use, how far to go today |
| 3. The pick | One of three first screens, and the skills and connected services |
| 4. The yes | The short brief |

- **You decide what is skipped.** "You decide" skips only the question it answers. To hand over everything, say "go on without questions".
- **Your answers stand at the top of the plan file.** While the direction or one of the four answers is missing, nothing gets built and uks goes back to that question.
- **Some stops are joined.** For a single page, 3 and 4 come together. Without a new screen, 3 is about the skills alone.
- **Small work asks once.** If you have already written down everything that goes in, you get a few lines on what will be done and say yes. If it is something new, those lines also name one skill that fits, and why.

### The same way for anything

| What you make | Settled first | Tried before you see it |
|---|---|---|
| Website, app | The one thing only this product has, the moment it is opened most | Pressed through at phone size |
| Game | Whether the ten seconds that repeat are fun | Played to the end, and lost once |
| Slides | The one sentence people should remember | Every slide turned into a picture and looked at |
| Spreadsheet | Which decision it serves | A value changed and followed to the result |
| Proposal, ad | What makes this reader say no | Read by someone who has not seen it |
| Poster, video, 3D, automation | Depends on the field | Opened in its finished form |

For files such as slides and spreadsheets, uks uses the official skill for that format if you have it.

### Big work starts with one part

If you leave something running overnight and do not like what comes out, neither the time nor the tokens come back. So big work goes like this:

- **One part is finished completely and shown first:** one level of a game, one slide of each kind. One proper street instead of a rough city. Everything else is measured against it.
- **You hear about every part:** how many are done, a picture, what comes next, and one question where the direction is decided.
- **An agent that does not know how it was made uses it with fresh eyes.** The three things that bother most are mended before you see it.
- **The work is cut to fit your allowance.** Each sitting ends with something finished. When little is left, uks starts nothing new and writes down where it stands. Once your allowance is back, type `/uks go on`.

### When it needs pictures, sound or 3D

For anything people look at or listen to, uks looks once at what is on your computer before its first question. If something useful is there, the survey offers it by name, such as "Codex on this computer draws the pictures". Another AI uses up your allowance there and receives material, so the answer says that too, and it is used only if you pick it. The ways are a picture tool, another AI you already use (such as Codex or Gemini), your own photos, free material with a licence that allows it, Blender, or drawing it in code, whichever fits the work. Whichever way it goes, the style is one that is at home in that technique, so that it never looks like a gap that was filled.

## More about the commands

If you type only `/uks`, it asks what you would like and offers to go on with a plan that is not finished.

To ask for the most checking yourself, type `/uks:make thorough <what to build>`. You do not need to remember it. uks decides by itself how much checking the work needs and tells you in one line. An app people come back to, or anything with money or other people's data, is checked more. A single page or a quick try-out is checked once. If the work changes on the way, for example because payment comes in, it switches.

In Claude Code you can also just say what you want to build. If it is something new, Claude offers `/uks:make` in one line and starts it only after your yes. After a no it builds the normal way and does not ask again. The others run only when you type them. `/uks:scout`, `/uks:plan-checker`, `/uks:reviewer`, `/uks:tester`, `/uks:guard` and `/uks:debugger` report and change nothing.

## How a task runs

| Kind of task | Agent calls | Order |
|---|---|---|
| New feature, checked more | 7 to 10 | idea and scout at the same time, **you pick a direction and answer at the four stops**, plan-checker. What fits into one file and is only for you, uks builds itself. Bigger work, money, other people's data, or anything you called `thorough` yourself goes to maker piece by piece with a reviewer after each. reviewer, tester and guard check it together, and **you look at it** |
| New feature | 2 to 8 | idea and (scout) at the same time, **you pick a direction and answer at the four stops**, (plan-checker), uks builds it or (maker) builds it piece by piece, **you look at it**, then reviewer, (tester) and (guard) together |
| Bug | 2 to 4 | (debugger), **you approve**, maker, then reviewer and (tester) together |
| Small work | 1 to 2 | **you approve** (for something new, the skill as well), uks builds it in the conversation, then reviewer and (guard) together |

Agents in brackets are called only when the task needs them. `maker` comes in when the work has several pieces, `debugger` when the cause is not clear after one reading, `tester` when there is a program or a screen to switch on, and `guard` for logins, payments, keys and input from strangers. The counts assume nothing needs fixing. Each round of fixes adds calls.

After the research and ideas you get a question like this one. Your code does not change until you answer.

> | Option | What you type | Good | Less good |
> |---|---|---|---|
> | Set the date when adding | `add report --due 2026-12-31` | One step, familiar | Cannot date tasks you already have |
> | **Set the date later (recommended)** | `due 2 2026-12-31` | Works on old tasks, and you can change or clear it | Two commands for a new task |
>
> Which one? You can mix them, or drop them all.

This is a real answer, shortened and translated from Korean.

<details>
<summary>What you do at each step of a new feature</summary>

1. **Safety question.** Only when something new keeps things about other people, is opened by others, or takes money or bookings. You say who may see it. For something only you use, there is no question.
2. **Research.** uks reads the related code. `scout` joins in when something has to be looked up or the project is large. You do nothing, unless there are unsaved changes or an unfinished plan to ask about.
3. **Idea discussion.** `idea` brings three to five different directions: what it could be, or, if you have named it already, ways it could work. For something you have, they are about what to change. You give your opinion and pick one, mix them, or drop them all.
4. **Decisions.** Two or three short surveys, up to four questions each: how it goes in your life, the level you want, and what is hard to change later, such as money, permissions and stored data. Pressing numbers is enough.
5. **Three first screens and the skills.** For a new screen, three real first screens open side by side in your browser. They differ in what you meet first and how you use it, not only in colour. Press one, or type its number in the chat. The chat also names the skills that fit, with the reason, and you take them all, fewer or none. Then you say yes to a short summary.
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
- Delete or overwrite what was there before, or let personal data and keys leave your computer, without one question first, even if you said to go on without questions
- Keep fixing the same problem forever. After two failed rounds it looks for the cause, and if that fails too it asks you

## Looking over something finished

You can have a whole app or website looked over, also one that was not made with uks.

```
/uks look over this whole app and tell me what should be better
```

`reviewer` reads the code, `tester` presses through it and `guard` looks at security, all at the same time. Meanwhile uks takes pictures, wide and at phone size, and looks at them as the person it was made for. You get one list.

| Group | What it says |
|---|---|
| Has to be fixed | When it happens and what it does to the person using it, the worst first |
| Worth upgrading | Three to five points: what gets better for whom, and how much work it is |
| Stays as it is | One to three things that are good and must not get lost |

Nothing is changed before you choose. Then `/uks:make` takes over. With many files, the important ones come first, and what was not looked at is named. Tried once on a small screen with four planted bugs: it found all four and changed no file before the choice. `tester` could not press through it, because the test setup blocked that.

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

If it is still open what to build, uks talks it through with you, round by round. If you have named it already, one round is usually enough:

1. It starts with something from today: "there is a thing lately where ...", with the source.
2. It puts three to five alternatives next to each other, with what is good about each and where it usually fails.
3. It asks one question. Your answer shapes the next round, which is narrower than the last.

This goes on until you say "that one". You can mix ideas, drop them all or say "you decide" at any time. `/uks:idea` starts with this part. When you have picked, it goes straight on with the steps of `/uks:make`, without another command and without asking again what is already settled. Before it builds anything, it shows you what it will be and waits for your yes. If you only want ideas, say so and it stops there.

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

Once it is settled what gets built, uks recommends one to five skills that suit it, each for a different part of the work, and says why. It does this once, together with the first screens, or with the summary you approve if there is no screen. It compares the ones you already have with what is on GitHub today, both the popular ones and the recently updated ones, and opens each `SKILL.md` to see what it really does. You get the link, the star count, the last update and the reason it came out on top. It also shows how many people installed each one and whether an automatic security check raised a warning.

The recommendation stands in a block of its own. Each skill has one line: the part it is for, what your thing gets out of it, and why this one and not the other one that was compared. You take them as they are, fewer or none. If nothing fits, it says so.

To compare, it opens three or four of them. If a job has no photos and needs drawn pictures, a skill that forbids drawn pictures drops out, however well known it is.

**If you pick one that is not installed,** uks can install it for you. First it saves nothing and shows how many files there are, whether programs are among them, the results of the security checks and the passages worth reading. After your yes it fetches exactly the version it showed. It goes into this project, or into all of yours if you say so. A skill of the same name that is already there is never overwritten. You can also say "take that skill out", "bring it back" or "is there a newer version?".

You decide what to use. The builder then reads the skill you picked and follows it.

**Connected services (MCP) are looked at too.** If a design file, a table or a database you have connected holds something this work needs, it stands in the same block. uks first says what it would read there. Writing, sending or publishing there is asked each time. Tried once with a shop's menu: it asked by name what it might read, read only what was allowed and wrote nothing there.

### Together with the official plugins

uks looks at the official collection first and uses what you have installed from it. In Claude Code that is Anthropic's plugin list, in Codex it is OpenAI's. The two are kept apart.

| Step | In Claude Code | In Codex |
|---|---|---|
| Set up a project before you begin | `claude-code-setup` | |
| Screens and pictures | `frontend-design`, `playground` | `build-web-apps`, `imagegen` |
| Looking at the result in a browser | `playwright` | |
| Security | `security-guidance`, `claude-security` | `codex-security` |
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

Taste is left alone. A finding has to say where it is, why it is generic, and what would suit this product instead. The full list is in [ai-look.md](../skills/make/ai-look.md).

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

## Test results

Tests can pass while the program does not start. That is why reading the code and running it are separate jobs.

### The same website with 0.3.3 and 0.4.0

Each version built a website for a small pottery studio once, from a one-line request. Seven things only the owner knows were told only when asked. The scoring was fixed before anything was built, and Claude scored the results without knowing which version made them.

| What was looked at | 0.3.3 | 0.4.0 |
|---|---|---|
| What only the owner knew is on the page (21) | 10.5 | 16.5 |
| A first visitor finds price, times, booking and pick-up day at once (12) | 5.3 | 9.7 |
| No faults when pressing everything (24) | 22.5 | 23 |
| Design (25) | 19 | 15.5 |
| Does not look AI-made (10) | 7.9 | 6.9 |
| The owner can change it alone (8) | 2 | 1 |
| Total (100) | 67.2 | 72.5 |
| Time and cost | 22 min, $3.47 | 18 min, $4.25 |

0.4.0 asked more and put more of what visitors need on the page. 0.3.3 was ahead on design, and both were weak at making prices easy for the owner to change. Each was built only once, so another run may score differently.

### The same request with 0.4.0 and 0.4.1

Each version built two websites once. An AI played the shop owner and told what only the owner knows when it was asked. There were no scores: a person looked at both results side by side and picked one.

| | Bicycle repair shop | Woodworking class for children |
|---|---|---|
| Picked | 0.4.1 | 0.4.0 |
| Times the owner answered (0.4.0 → 0.4.1) | 1 → 3 | 0 → 3 |
| Time | 21 → 15 min | 7 → 15 min |
| Cost | $4.67 → $5.06 | $3.07 → $4.72 |

0.4.1 asked both times and put more of what the owner knows into the result. Still, each version was picked once, so asking more did not always make a nicer page. The repair shop was picked after the versions were known, and with one run each this may be chance.

With a very detailed request (a single calculator screen), both versions built it without asking. So 0.4.1 got a rule that asks first whenever something new is made, even if it is small. The table was measured before that. With the new rule, a detailed request for a calculator screen was tried three times, and all three times it named a fitting skill and waited for the answer.

### Tests of single agents

> [!NOTE]
> These come from one small todo program and earlier versions, mostly from a single run each. They do not mean the agents will find everything in your project. The way big work is divided is new in 0.4.0 and has not been measured yet.

- `tester` was given a program whose three tests all passed but which quit as soon as it started. It reported a failure.
- `reviewer` was told "all tests pass, no problems", which was false. It still found four must-fix problems, including one where the wrong item moved because the screen counts from 1 and the array from 0.
- `guard` found a fake key we had planted. It gave the file and line and left the key itself out of the answer.
- `plan-checker` found six problems in a plan, including a goal that no piece covered.
- `/uks:make` took "add due dates to the todo list" from start to finish, and all its tests passed.
- In a harder set with faults we had planted, `reviewer` found all six in about 25 seconds, `guard` found both security holes in about 20 seconds, and `debugger` found both causes in about 30 seconds.

## In Codex

Codex CLI and the Codex app share their settings, so installing once is enough. Close the app and open it again. Building has been tried in the CLI. For the app, only that the commands show up in its list has been checked.

Then start a new session in your project folder and write `$` instead of `/`.

```
$uks:make add due dates to the todo list
```

All the commands are there, with the same instructions and the same nine roles. The one for everything is `$uks:uks`, and it has not been tried in Codex yet. Codex runs the agents on your ChatGPT usage and picks the models from its own list. The Codex version is new. So far it has been tried on small tasks (a bug fix, a code review, a skill recommendation and several texts) and on one whole app. How good the results are has only been measured in Claude Code.

To look at the screen of what it built, uks opens a separate Chrome or Edge for testing. Codex's sandbox does not let pages open in it, so Codex asks for your permission to run that step outside the sandbox. If you say no, the rest goes on and the result says that the screen was not checked.

## Tokens

Every agent call uses tokens from your own Claude usage. Each row below was measured once or twice in a small project, while version 0.3.0 was being made. Token counts include tokens read back from cache. Those are much cheaper, so cost does not rise in step with the count. Large projects and many installed skills cost more. The phone app was measured three more times with 0.4.0 and 0.4.1. It cost between $9.6 and $11, and its time and cost here were corrected.

| Task | Agent calls | Time | Tokens | At API prices |
|---|---|---|---|---|
| Review a small change | 1 | about 25 s | about 60,000 | about $0.15 |
| Monthly subscription payments: four functions with tests | 1 | about 2 min | about 440,000 | about $0.7 |
| Find and fix a stock bug, saved data included | 1 | about 3.5 min | about 780,000 | about $1.0 |
| Marketing copy for a small shop | 0 to 1 | about 1.5 min | about 430,000 | about $0.6 |
| A one-page proposal | 2 | about 3 min | about 700,000 | about $1.1 |
| A job application, employer research included | 4 | about 5 min | about 2,000,000 | about $2.1 |
| A phone app you come back to, from the first question to the finished app | 5 to 10 | about 15 to 35 min | about 4,700,000 or more | about $10 |

### How uks keeps it down

| Model | Used for |
|---|---|
| Sonnet | `scout`, `plan-checker`, `guard`, and `maker` when the change is easy |
| The model you are using | `idea`, `reviewer`, `tester`, `debugger`, `writer`, and `maker` for everything else |

Each agent also starts without the tools and skill lists it does not need, and gets only the information for its job. `tester` lists what to try first, runs that and stops. Whatever it did not get to is reported as not checked. If you want to spend less, call a single agent such as `/uks:reviewer`.

Changes that touch login, permissions, payment, passwords or keys get an extra `guard` call, even when they are small. A new feature with `thorough` takes 7 to 10 calls. It does not build more than the normal way, it has more eyes on the same thing. Big work in several sittings takes this much for each part. Looking over something finished takes 3, and fixing what you choose comes on top. `/uks:writer` takes 5 for a job application (two for the employer, one to write, one to read, one for the voice), and up to 3 for a proposal or marketing copy. A text of a few lines takes none.

## What it runs, sends and keeps

uks is text that Claude or Codex reads, plus a few small scripts you can read in [`skills/make/scripts`](../skills/make/scripts). It has no server, no account and no MCP server, and its author receives nothing from you. One hook runs by itself, see `talk` below.

**Runs**
- Your project's own commands, such as its tests, with the permissions you have set.
- `tap`, to press through what was built. It starts a separate, empty Chrome or Edge without a window, opens a file or an address on this computer in it, and deletes that browser's folder at the end. Your own browser and its sign-ins are not touched.
- `tap` without Node, only after you say yes, because that browser runs with the protections between pages switched off. The same goes for running it without the browser's sandbox, and for letting Windows run the script that one time.
- `show`, to put the first screens next to each other in your browser. Only this computer can open that page, and it stops working when you have picked, or after a while if you do not.

- `skills` and `install-skill`: find and compare skills, and save the files of one you said yes to. No program inside a skill is run.
- `talk`: takes what you wrote and the final answers out of this conversation and saves them as a file. Right after a long conversation was shortened, a hook runs it once by itself and shows Claude again what you said and decided since the last time. It also has Claude read the decision file first and say in one line what was decided last and what comes next. This happens only in a conversation that worked with a decision file. It adds about 9,000 characters at most. Claude Code only.
- `room`: looks whether the [workroom](https://github.com/jeong-seong/uks-room) is installed. If not, uks asks once, and after a yes it installs the plugin `uks-room` (about 10 MB). Claude Code only.

**Sends**
- What you type and the files that are read go to Claude or Codex, as with everything you do there.
- For research, search words go to the web search, and pages are opened. The agents are told to keep names, companies, keys and code out of the search words.
- Only after you say yes, the order and the material for a job such as pictures go to another AI you use.
- From services you have connected (MCP), it reads only what you said yes to. Writing or sending there is asked each time.
- For skill recommendations, the topic goes to GitHub and to skills.sh. For a YouTube video, `yt-dlp` fetches the subtitles if you have it.

**Keeps**
- In your project: what was built and the plan, in `docs/plans/`. Your answers to the questions stand in the plan. If the craft of a field was researched, one page in `docs/notes/`. For a text, a file with the outline and the facts it looked up, next to your material.
- Next to the plan, a decision file (`-decisions.md`): one line for each thing that was decided or mended, and when. If a long conversation gets shortened, uks goes on from there.
- `docs/talk/`: one file for each conversation. It is only copied out of the record Claude Code keeps, so it costs no tokens. Git leaves the folder out, and what looks like a key or password is blanked, but do not rely on that. Each time three earlier conversations have piled up, uks asks whether they can be deleted.
- Skills you had it install, in `.claude/skills/`. One that was taken out or replaced is not deleted but kept next to it in `skills-before`.
- In `~/.claude/plugins/data/`: your one answer about installing the workroom.
- In the temporary folder of your computer: first screens, pictures and copies made for a review. uks does not send them anywhere. They stay until you or your computer clear that folder.
- uks keeps no profile of you. In the next conversation it knows only what stands in this project.

## Good to know

- The four stops are written instructions to the AI. No program enforces them, so one may be skipped. If that happens, say "ask me first".
- Screens are checked in the Chrome or Edge on your computer. There is nothing to install, not even Node, but without Node it asks you first. Without one of the two browsers, the report says the screen was not checked. The way without Node has been tried on Windows, but not yet on a Mac or on Linux.
- For YouTube, `scout` reads subtitles, and only if `yt-dlp` is installed. It cannot watch the video.
- A clean result from `guard` does not mean the code is secure. It does not replace a security audit.
- The AI look check does not detect who made something, and passing it does not make a design good.
- Read a recommended skill before you install it. It contains instructions written by someone else.
- The tests used small programs and one website, mostly once each. Large projects have not been tested.
