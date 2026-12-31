---
name: uks
description: The one command to remember. Say in your own words what you want, and uks builds, fixes, writes, looks something up or checks what is there.
argument-hint: "<what you want>"
disable-model-invocation: true
---

# One command for everything

What they want: $ARGUMENTS

Work out what they want to have in the end, and start on it in this same turn. Do not show the list below, do not ask which part of uks to use, and do not name the parts. One short line in everyday words says what you are about to do.

| What they want in the end | What you do |
|---|---|
| Something new (an app, a site, a game, slides, a spreadsheet, pictures, a tool), something changed, something that works again, or to go on with earlier work | Call the `uks:make` skill with their words as the task. It sees for itself how big the work is, and asks for what is missing |
| Ideas, or someone to think it through with, because it is still open what to build | Read `${CLAUDE_SKILL_DIR}/../idea/SKILL.md` and work by it |
| A text for someone else to read, such as a job application, a proposal, an ad or a notice | Read `${CLAUDE_SKILL_DIR}/../writer/SKILL.md` and work by it |
| To know something that has to be looked up, in the project or outside, or which skill fits | Call the agent `uks:scout` |
| To know why something goes wrong, without having it fixed | Call the agent `uks:debugger` |
| To have a finished app, site, game or tool looked over as a whole, or to hear what could be better about it | Work by "Looking over something finished" below |
| To know whether a change or a plan is good | Call the agent for the kind of check: `uks:reviewer` reads changed code, `uks:tester` runs it and presses through it, `uks:guard` looks at security and personal data, `uks:plan-checker` reads a plan. Asked in general, such as whether it is ready, call the first three in one message |

- **Something broken gets repaired.** Only when they say that they just want to know the cause, it stays as it is.
- **A question gets an answer and changes nothing.** What you can answer after a look at one or two files, answer yourself, without an agent.
- **Two things at once:** do them one after the other, in the order in which one needs the other.
- **Nothing written after the command:** see whether `docs/plans/` holds a plan that is not finished, and read "Where it stands" in it and the end of its decision file. Then ask in one line what they would like, offer to go on with that plan if there is one, give two or three examples that fit this folder, and stop.

In a file you were sent to read, `${CLAUDE_SKILL_DIR}` is the folder of that file, and `$ARGUMENTS` is what they want.

## Looking over something finished

1. **Get to know it yourself, in one round trip:** the README, the list of files, how it is started. Ask one question only if none of that shows whom it is for.
2. **Call `uks:reviewer`, `uks:tester` and `uks:guard` in one message.** `reviewer` and `guard` stop when nothing has changed, so give both the paths to read and this sentence: "Judge these files as a whole, whether they have changed or not." Leave out libraries and generated files. If there are more than about 15, take those that keep data, handle money or sign-in, or do the main thing people come for, and name the rest under "not looked at". Also ask `reviewer` what will make the next change hard, such as one value written in several places. `tester` does the main thing people come for, from start to end. Tell it to install nothing: what is missing to run it goes into the list.
3. **Meanwhile, look at it as the person it was made for.** Take pictures, wide and at phone size, with `${CLAUDE_SKILL_DIR}/../make/scripts/tap.mjs`, and hold them next to `ai-look.md` and `app-check.md` in `${CLAUDE_SKILL_DIR}/../make`. That is where most of the upgrades come from.
4. **Show one list in three groups:**
   - **Has to be fixed:** the worst first, each with when it happens and what it does to the person using it. The small ones follow in one line each.
   - **Worth upgrading:** three to five, the most useful first, each with what gets better for whom and how much work it is. Every one rests on something seen in the code, the run or the pictures, never on what other apps have.
   - **Stays as it is:** one to three things that are good and must not get lost.
5. **Let them choose, and change nothing before that:** everything that has to be fixed plus your first upgrade (recommended), only the fixes, or their own pick. Then call `uks:make` with what they chose as the task and the third group as what must stay. At the end, say for each point how it was shown to work.

## When you call an agent

Give it their words, the files they named and the language to answer in. If they named nothing, `reviewer` and `guard` look at every change that has not been committed, `tester` at the basic usage in the README, and `plan-checker` at the newest file in `docs/plans/` without `-decisions` in its name.

Then tell the user in their language what came out: the answer to their question first, then every finding with what it means for the person using the thing. Do not drop any, and do not make them sound smaller. If something should be fixed, ask at the end whether to do it. After a yes, call `uks:make` with the findings as the task.
