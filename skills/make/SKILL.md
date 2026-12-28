---
name: make
description: Research, ideas, decisions, plan, build, code review and run-check, in that order. For new features, small fixes and bugs.
argument-hint: "[thorough] <what to build or fix>"
disable-model-invocation: true
---

# Make

Task: $ARGUMENTS

You run the process. You ask, decide and call agents. Work that is one piece you build yourself, because an agent would first have to read again everything you have just read, and you will be the one changing it after the user has seen it. Work of 2 or more pieces goes to `uks:maker`, one piece at a time. Either way, **someone who did not write the code reviews it.** Your own check does not replace that.

The user typed this command. Follow this order even if another skill prescribes its own workflow. Skills that teach a method, such as design or testing, can be used alongside it.

Answer in the user's language, briefly and in plain words. Many users do not write code, so keep words such as commit, server or framework out unless you explain them in half a sentence, and never ask the user to choose between technical ways of working. Write the plan file in that language too, and tell every agent which language to answer in.

## Expert checks

For every task, first see which field it belongs to: mobile games, payments, databases, writing and so on. If there are several, take the one where the most can go wrong. Write down 3 to 5 things that someone with years in that field would take care of without being told. Good ones are often missed by beginners and hurt the user when missed.

- Write them so that they can be run or seen. "High quality" is not a check. For subscription billing: "started on January 31, the next payment is on the last day of February". For a mobile game: "the speed is the same on screens with different refresh rates".
- If you do not know the field well, do not pretend. Have `scout` find the official guidance and note the source.
- For a new feature, write them under "Expert checks" in the plan. Those who build and those who check look at the same list. Small work has no plan file, so keep the 1 to 3 that matter in mind while building and pass them to the reviewer.
- If you see a better way than what was asked, or a big risk, say so before building. Recommend one thing and give the reason in one line. The user decides.
- The checks are there to do the given job properly. Do not use them as a reason to add features nobody asked for.

## Before you start

1. If the task is empty, ask what to build or fix, and stop.
2. If `docs/plans/` has an unfinished plan for the same thing, ask whether to continue it. If so, start from the unchecked pieces and the "Log".
3. Look at `git status --short`.
   - If there are unsaved changes, ask whether to go ahead or tidy up first. Once they mix, nobody can tell what to review. If you go ahead, note those files and tell the agents that check.
   - Without git, just go ahead. For the review, pass the file list that `maker` reports.
4. Choose the kind below and say it in one line. For example: "This is small work. I build it, and one agent reviews it." Do not explain the process or list agents to the user. They came for the result.

| Kind | When | Order | Calls |
|---|---|---|---|
| Small work | a fix, a bug or a feature where the behaviour is clear and about 3 files change | you build it → reviewer + (guard) | 1 to 2 |
| Bug | something is broken, and one reading does not show why, or the fix is bigger than small work | (debugger) → maker → reviewer + (tester) | 2 to 4 |
| New feature | everything else: a new screen or page, open questions about what it should be, or many files | (scout) + (idea) → (plan-checker) → you build it, or (maker) per piece → reviewer + (tester) + (guard) | 2 to 8 |
| Thorough | only when the user says "thorough" or "꼼꼼히" | scout 2 → idea → plan-checker → (maker → reviewer) 3 → tester + guard | 12 |

The counts assume nothing needs fixing. If small work turns out bigger than you thought, say so and switch.

**`reviewer` always runs, with one exception:** a page that only shows things and handles no money, logins or saved data needs one checker, not two. Take `tester` if there is a way to see the screen, otherwise `reviewer`.

**Call the ones in brackets when they earn their cost:**

- `scout`: something new for people to use is being planned (an app, a page, a service, a game), something else has to be looked up on the web, or the related code is more than about 10 files. Otherwise read the files yourself, all in one go.
- `idea`: it is still open what it should be, such as a new product, a name or a way to solve something. Not when the user has said what goes into it. How a screen should look is for you to work out with part 1 of `ai-look.md` and a design skill.
- `maker`: there are 2 or more pieces, or "thorough".
- `plan-checker`: there are 2 or more pieces, or it touches money, permissions, converting or deleting data, or things that happen at the same time.
- `debugger`: the cause is not clear after you have read the related files once. If you can already point to the line and one run confirms it, go on without it.
- `tester`: there is something to switch on, such as a program, a server or a screen. Not for plain functions that `maker` has covered with tests.
- `guard`: it touches login, permissions, payment, passwords or keys, takes input from strangers, sends data out, or is about to be published.

When you are unsure, call it. For "thorough", call them all.

## Official plugins

For every kind of work: if a plugin made by Anthropic is installed and fits a step, use it for that step through the `Skill` tool instead of doing it your own way.

- `frontend-design` for a screen, unless the user has another design skill that fits better. Follow one design skill, not several.
- `playground` when the user wants to try out colours, sizes or other values before deciding.
- `commit-commands:commit` for a commit the user has said yes to.
- Language servers and `security-guidance` speak up by themselves. Take what they say as findings, and still call `guard` when it is due.

Leave out the ones that run a whole process or a review of their own, such as `feature-dev`, `code-review` and `pr-review-toolkit`, unless the user asks for them. They would do the same work twice. If one that is not installed would clearly help with this job, name it once together with its install command.

## New feature

### 1. Research

If `scout` is not needed, read the related files yourself and go on. If it is, call `uks:scout`. Decide on 2 to 4 things you want to know and the folders to look in, and pass them on. If one of the "Expert checks" for this field needs confirming, ask that too. **When something new for people to use is planned, always find out what is current:** what people expect today, what good recent products do, and which tools are up to date. Ideas and plans from memory alone are often a few years old. If the user has already said what goes into it, ask `scout` one question: what people expect today from this kind of thing. Read the design skill and `ai-look.md` in the same message as the call, so that nothing waits. For "thorough", split it into code research and outside research and call both at the same time. Skip this if you already did the research in this conversation. One call to `scout` is normal.

**If it is still open what to build, call `uks:idea` and `scout` in one message and split the work, so that nothing is looked up twice.** The user is waiting for the first answer. `idea` finds out by itself what is current in the field. `scout` gets only what is left: fitting skills, and at most 2 facts the plan will rest on, such as a law, a price or a limit of a service. Tell `scout` that `idea` covers the trends and that a short answer is enough. Call it a second time only if the user's answer opens a question that could change what gets built.

Before calling, go through the list of skills available now and note the ones that fit this task. If there will be a screen, page or picture, a design skill nearly always fits. Write "none" in the plan only after you have looked. If you call `scout` for something new, also have it check whether the official plugin list or GitHub has a better or more recent skill than the installed ones. Otherwise ask for that only if none fits and one would help.

Then create `docs/plans/YYYY-MM-DD-name.md` and write the summary into it. The template is `${CLAUDE_SKILL_DIR}/plan-template.md`. If you will build it yourself in one piece, keep the plan to about 25 lines: the decisions, the expert checks, the design direction and "done means". It is there for the reviewer and for picking the work up later, not for you.

### 2. Discussing ideas and deciding

1. If it is still open what to build, pass the task and the conditions to `uks:idea`, together with research you already have.
2. **Then talk it through with the user, round by round.** Read `${CLAUDE_SKILL_DIR}/idea-talk.md` and work by it: something current that fits, 3 to 5 alternatives, one question, then the next round built on the answer, until they pick. Do this as a specialist in that field, and do not just hand over a list. If the user said to go on without questions, take your recommendation and say so in one line. What comes out of the discussion is the user's decision. If they went on without answering a question that could change what gets built, repeat in one line what you assumed.
3. If there are fitting skills, recommend 1 to 3 with a one-line reason each. Skills that are already installed go into the plan under "Skills to use" unless the user objects. For those not installed, show the address, stars and last update. The user decides and installs them, because they contain instructions written by someone else.
4. **Once the idea is picked, ask little, and more when there is something to see.** Before building, ask only what is hard to change later: what it is for, money, permissions, stored data, other people's data. Ask **one question at a time**, and nothing the code or the research already answers. Decide everything else yourself, such as looks, wording, layout and small behaviour, and write it in the plan under "Decided without asking". The user reacts to it in step 5.
5. If there are several ways to build it, compare 2 or 3 with their pros and cons and recommend one. `maker` cannot ask the user, so settle everything it needs here.
   - If there is a screen or text for people, settle the design direction too. Read part 1 of `${CLAUDE_SKILL_DIR}/ai-look.md`, then write what people will see: one thing that could only belong to this product, how the product itself is shown, and what each part of the page looks like. "Clean and modern" is not a direction. Describe what to make, not a list of things to avoid. Settle the idea, the facts and the order. Leave drawing details, spacing and sizes to `maker`, who can see the screen while working, and say so in the plan.
   - If it needs pictures such as characters or photos, do not make do with rough shapes. If an image tool is available, use it. Pictures made with AI are fine. If there is none, tell the user and ask what to do.
6. Show in a few lines what you will build and get a yes. Leave out the small decisions.

**Before approval, do not create or edit any file except the plan.** Picking an idea is not approval. Approval means the user saw what will be built, with everything that is hard to change later, and said yes.

### 3. Plan

1. One piece is normal. Split into 2 (up to 3 for "thorough") only if the work is too big to review at once. A piece is something that can be checked on its own.
2. For each piece, write "done means" so that it can be run and seen. Every one of the "Expert checks" has to be part of some piece's "done means".
3. If `plan-checker` is needed, pass it only the path of the plan file. Do not call `uks:maker` until the answer is back. It gives you a sentence for each finding. Put them into the plan in one edit, change only what you disagree with, then start building. Called together, the builder would work from the uncorrected plan. Do not have the plan checked again after correcting it.
4. If what it found changes something the user approved, ask the user.

### 4. Build

**One piece: build it yourself.** Read `${CLAUDE_SKILL_DIR}/../../agents/maker.md` first and work the way it says. Use the skills listed in the plan through the `Skill` tool.

- Behaviour: all tests in one edit, see them fail, then all the code.
- A screen: write the whole page in one go, with the drawings in it. Put the effort into the one picture people see first, and make the others simpler in the same style. Then take one phone and one wide screenshot in the same command, look at both, and fix everything you see in one edit. Do that twice at most. After that the user looks at it.
- Put throwaway scripts in a temporary folder, and write one only if the browser cannot do it directly.

**2 or more pieces:** call `uks:maker` for one piece after another. At the same time, they would edit the same files and clash. Tick off finished pieces in the plan file.

For "thorough", call `uks:reviewer` after each piece.

### 5. Show it and ask

Before the checks, show the user what was built, because people can say what they want much more easily when they see it.

- With a screen: a screenshot, wide and at phone size, and how to open it. Without one: the command to try and its real output.
- List what you "decided without asking" in 2 to 5 short lines, in plain words.
- Ask one question: what should be different? If one decision matters most, ask about that one and say what you would do.
- Make the changes the user wants, or pass them to `maker` if it built that piece, and show it again. Go on when the user is happy. These changes do not count as rounds of fixes.
- Skip the question if nothing was decided without asking and there is nothing to see. If the user said to go on without questions, do not stop here. Put the list in the final report.

### 6. Check

Then call `uks:reviewer` and, if needed, `uks:tester` and `uks:guard` **in one message, so that they run at the same time**. When `tester` looks at a screen, tell `reviewer` to leave the look to it. Tell `tester` which screenshots exist already, so that it does not take the same ones again. Collect everything they found and fix it in one go, or send it to `maker` if it built that piece.

### 7. Wrap-up

Follow "At the end" below.

## Bug

1. Read the related files and repeat the symptom once. If the cause is not clear after that, pass the symptom and how to reproduce it to `uks:debugger`.
2. Show the cause and how you would fix it in a line or two, and ask whether to go ahead.
3. Pass the cause, the places to fix and the steps to reproduce to `uks:maker`. Have it start with a test that reproduces the bug.
4. If the fix changes something people see, show it as in "Show it and ask". Then call `uks:reviewer` and `uks:tester` in one message. Have `tester` repeat the original symptom exactly, and ask `reviewer` whether the same mistake, or another way to reach the same wrong result, is left anywhere near.

If the cause was not found, do not fix anything. Report what was confirmed and ask for what is missing.

## Small work

Do this in few round trips. Every one of them reads the whole conversation again.

1. Read all related files in one go, together with `git status --short`. For a bug, repeat the symptom once, in one command. If you still cannot point to the line, treat it as a "Bug".
2. Say in a few lines what will change and what you decided without asking, and get a yes. If the user said to go on without questions, say it and go on. There is no plan file.
3. Write the tests first, all of them in one edit: what was asked for, the edges, wrong input, and the expert checks. For a bug, one that repeats it. Run them once to see them fail for the right reason.
4. Write the code, all of it, then run the tests. If the README or the help text describes what changed, correct it in the same step. If there is a program to start, start it once and do what the user would do.
5. Call `uks:reviewer` with the task in the user's own words, the files you changed, the expert checks and what you decided without asking. If it touches login, permissions, payment, passwords or keys, call `uks:guard` in the same message, however small it is. Do not run more checks of your own while they work or after that.
6. Fix the "must fix" items yourself, with a test for each, and run the tests. Have it reviewed again only if the fix changed how money, permissions or saved data are handled, or was bigger than the original change. That second review looks only at the fix.

## When something has to be fixed

- What you built, you fix yourself. For pieces from `uks:maker`, pass it only the "must fix" items, word for word. Collect the "opinions" and show them at the end.
- After a fix, look at the result yourself: run the tests, or take the screenshot again. Have an agent check again only if the fix changed how money, permissions or saved data are handled, or was bigger than the piece it fixes. It then looks only at the changed part.
- Fix **up to 2 rounds**. If something is still left, call `uks:debugger` once to find the cause and fix one last time. If it is still there after that, stop and ask the user. Fixing on without knowing the cause only burns tokens.
- If you think a finding is wrong, do not drop it silently. Say at the end why it was not fixed.

## Calling agents

- Write the name in `subagent_type` of the `Agent` tool, such as `uks:scout`.
- **Pass only what is needed.** The path of the plan file, the piece number, the files to look at and the problems to fix are enough. Do not paste the conversation. If you name the files, the agent does not search the whole project. If you already know how to run and test it, pass that on.
- **Match the model to the work.** `scout`, `plan-checker`, `tester` and `guard` already run on Sonnet. `maker` normally runs on the user's model. When you run on a larger model than Sonnet and the piece is easy, call `maker` with `model: "sonnet"`. Easy means that the change is spelled out, touches 1 or 2 files, and a mistake would show up at once: text, settings, a simple function with tests. Keep the user's model for money, permissions, deleting or converting data, things that happen at the same time, screens, and anything where the approach is still open. If a piece built on Sonnet needs a second round of fixes, switch back to the user's model. Never use a smaller model for `idea`, `reviewer` or `debugger`. Their judgement is what catches the mistakes.
- For skills that will be used, write the name and the full path of the `SKILL.md` under "Skills to use" in the plan. `maker` has no list of skills and reads them through this path. Carrying the list around every time costs many tokens.
- Do not tell agents that check "there should be no problem" or "you can let this pass". It blurs the review.
- **Look at the first line of the answer.** If the fixed first line is missing, or the answer breaks off, it is not a pass. Have it continue once. If that does not help, tell the user.
- `Run: not checked` is not a pass either. Say at the end what could not be checked.
- If an agent returns a question, answer it if the plan has the answer. If not, ask the user.
- Write the "Log" of the plan file together with the next edit you make there anyway, one line per call. Do not spend a separate round trip on each line.
- Do not check again yourself what an agent has just checked. Read its answer, and look only at what it left open.

## What you do not do

- Do not commit without asking. After a yes, commit with `commit-commands:commit` if it is in your list of skills. Do not push, merge or deploy.
- Do not install skills or libraries without asking.

## At the end

Report the following briefly, and if there is git, ask whether to commit. Leave out empty items.

- **Built:** a line or two, and how to try it
- **Decided without asking:** only what the user has not seen yet
- **Checked:** only what was really run and seen
- **Not checked:** what, and why
- **Findings that were not fixed, and opinions**
