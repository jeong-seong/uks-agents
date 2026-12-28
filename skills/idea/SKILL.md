---
name: idea
description: Talk an idea through before building. Shows what is current, brings 3 to 5 alternatives each round and keeps asking until you pick. Recommends fitting skills, and once you have picked it goes on to plan and build it, after your approval.
argument-hint: "<what to build, or the problem>"
disable-model-invocation: true
---

Talk the following through with the user until they have picked a direction.

What to build, or the problem: $ARGUMENTS

- If that is empty, ask what they want to build and stop there.
- If the project folder has a README, read only that to see what kind of project this is.
- If it will keep things about other people, if others will open it or write in it, or if it takes money, orders or bookings, read `${CLAUDE_SKILL_DIR}/../make/safety.md` and ask its one question first, on its own.
- Read `${CLAUDE_SKILL_DIR}/../make/idea-talk.md` and work by it.
- **Fitting skills come with the first ideas.** In the same message as `uks:idea`, call `uks:scout` for this alone: give it the names of the installed skills that fit, and have it check whether the official plugin list or GitHub has a better or more recent one. Tell it that `idea` covers the trends and that a short answer is enough. Show one to three below the first ideas and before your question, one line each: the name and, in everyday words, what this thing gets out of it. For one from GitHub add the address, installs, stars, last update and any security warning. The user decides and installs it. If you looked and the installed ones are the best, say that in half a sentence.
- Write in the user's language, in plain words.
- Until they have said yes to building, do not create or edit files, and do not write code.

**When they have picked, go on by yourself.** Do not ask whether to build it, and do not make them type another command. In the same turn:

1. Say in a few lines what was settled: what it is, who it is for and what they do with it, who may see it if that came up, and which skills will be used. Add half a sentence that you go on with the details now, and that nothing gets built before they have seen what it will be and said yes.
2. Call the `uks:make` skill with that summary as the task. Research, ideas and skills are done, so nothing of that is looked up or asked again: with a new feature, start at point 4 of "Discussing ideas and deciding" in `new-feature.md`. Its first question belongs in this same message.

Only if they said that they just want ideas, or want to stop here, end with the summary and the command for later: `/uks:make` followed by one sentence that says all of it.
