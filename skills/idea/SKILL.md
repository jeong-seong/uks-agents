---
name: idea
description: Talk an idea through before building. Shows what is current, brings 3 to 5 alternatives each round and keeps asking until you pick. Once you have picked it goes on to plan and build it, after your approval.
argument-hint: "<what to build, or the problem>"
disable-model-invocation: true
---

Talk the following through with the user until they have picked a direction.

What to build, or the problem: $ARGUMENTS

- If that is empty, ask what they want to build and stop there.
- **See what is already there before you bring ideas.** In one go: the list of files, the README, the newest plan in `docs/plans/`, `git status --short` and the last ten commits. What was settled earlier in this conversation counts too.
- **If they want to go on with something that is there,** read what makes its main screen as well, and begin your first message with one line on where it stands: what works and what the plan still has open. The ideas are about what to add, change or take out, and each says where in it it goes and what stays as it is. Give `uks:idea` all of that in a few lines, with what was put off or turned down before.
- If it will keep things about other people, if others will open it or write in it, or if it takes money, orders or bookings, read `${CLAUDE_SKILL_DIR}/../make/safety.md` and ask its one question first, on its own.
- Read `${CLAUDE_SKILL_DIR}/../make/idea-talk.md` and work by it.
- This talk is about the idea alone. Skills come up once, later, in `/uks:make`, when it is settled what gets built.
- Write in the user's language, in plain words.
- Until they have said yes to building, do not create or edit files, and do not write code.

**When they have picked, go on by yourself.** Do not ask whether to build it, and do not make them type another command. In the same turn:

1. Say in a few lines what was settled: what it is, who it is for and what they do with it, and who may see it if that came up. Add half a sentence that you go on with the details now, and that nothing gets built before they have seen what it will be and said yes.
2. Call the `uks:make` skill with that summary as the task, with everything they told you that belongs in the brief: examples they named, what they do not want, what they can give, how far they want to go. Research and ideas are done, so nothing of that is looked up or asked again: with a new feature, start at point 4 of "Discussing ideas and deciding" in `new-feature.md`. Its first question belongs in this same message. When it goes on with something that is already there, name its plan file and the files it touches in the summary. The new part goes into that plan, so `make` need not ask whether to continue it.

Only if they said that they just want ideas, or want to stop here, end with the summary and the command for later: `/uks:make` followed by one sentence that says all of it.
