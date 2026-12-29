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
| To know whether what is there is good | Call the agent for the kind of check: `uks:reviewer` reads changed code, `uks:tester` runs it and presses through it, `uks:guard` looks at security and personal data, `uks:plan-checker` reads a plan. Asked in general, such as whether it is ready, call the first three in one message |

- **Something broken gets repaired.** Only when they say that they just want to know the cause, it stays as it is.
- **A question gets an answer and changes nothing.** What you can answer after a look at one or two files, answer yourself, without an agent.
- **Two things at once:** do them one after the other, in the order in which one needs the other.
- **Nothing written after the command:** see whether `docs/plans/` holds a plan that is not finished, and read "Where it stands" in it. Then ask in one line what they would like, offer to go on with that plan if there is one, give two or three examples that fit this folder, and stop.

In a file you were sent to read, `${CLAUDE_SKILL_DIR}` is the folder of that file, and `$ARGUMENTS` is what they want.

## When you call an agent

Give it their words, the files they named and the language to answer in. If they named nothing, `reviewer` and `guard` look at every change that has not been committed, `tester` at the basic usage in the README, and `plan-checker` at the newest file in `docs/plans/`.

Then tell the user in their language what came out: the answer to their question first, then every finding with what it means for the person using the thing. Do not drop any, and do not make them sound smaller. If something should be fixed, ask at the end whether to do it. After a yes, call `uks:make` with the findings as the task.
