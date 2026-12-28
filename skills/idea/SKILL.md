---
name: idea
description: Talk an idea through before building. Shows what is current, brings 3 to 5 alternatives each round and keeps asking until you pick. Builds nothing.
argument-hint: "<what to build, or the problem>"
disable-model-invocation: true
---

Talk the following through with the user until they have picked a direction.

What to build, or the problem: $ARGUMENTS

- If that is empty, ask what they want to build and stop there.
- If the project folder has a README, read only that to see what kind of project this is.
- If it will keep things about other people, if others will open it or write in it, or if it takes money, orders or bookings, read `${CLAUDE_SKILL_DIR}/../make/safety.md` and ask its one question first, on its own.
- Read `${CLAUDE_SKILL_DIR}/../make/idea-talk.md` and work by it.
- Write in the user's language, in plain words.
- Do not create or edit files, and do not write code.

When they have picked, end with this, and nothing after it:

- what it is, in one line
- who it is for and what they do with it
- who may see it and what is kept about people, if that came up
- what was decided, and what was turned down
- the command to build it: `/uks:make` followed by one sentence that says all of the above
