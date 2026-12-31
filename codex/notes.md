# Using uks in Codex

The files in `skills/` and `agents/` were written for Claude Code. Everything in them applies here too. Only the names of the tools are different. Read them with this list.

| In the files | In Codex |
|---|---|
| `$ARGUMENTS` | what the user wrote after the skill name |
| `/uks`, `/uks:make`, `/uks:idea` and so on | `$uks:uks`, `$uks:make`, `$uks:idea` and so on. Write it this way when you mention one to the user |
| `${CLAUDE_PLUGIN_ROOT}` | the folder above this one, which holds `agents/`, `skills/` and `codex/` |
| `${CLAUDE_SKILL_DIR}` | the folder of the `SKILL.md` you are reading inside `skills/`, not the short one inside `codex/skills/` |
| the `Agent` tool with `subagent_type: uks:<name>` | `spawn_agent`, as described below |
| the `Skill` tool | read the `SKILL.md` of that skill and follow it |
| `SendMessage` to an agent that is done | `followup_task` for the same agent |
| `model: "sonnet"` | a smaller, faster model from the list `spawn_agent` offers, effort `medium` |
| run a script in the background, and be told when it ends | start it, leave it running, and look at its output again with a long wait, up to 5 minutes at a time. If the user answers in the chat first, end it |
| one `Write`, several `Edit` calls in one message | one `apply_patch` with all of it |
| the frontmatter between the `---` lines | settings for Claude Code. Skip it, except for what "Calling agents" below says |

## Talking with the user

- **Ask in your last message, and then stop.** Do not use a question tool that lets you go on working, such as `request_user_input_async`. You would build on a guess while the user is still reading, and the question would be buried. Write the question as the last line of the message, with the choices above it, and end the turn.
- **Before that message, wait for the agents you started for it,** so that what they found is in it.
- **Only the last message stays open.** What you send while working folds away when the turn ends. So the last one holds everything the user needs, complete: all the ideas with your recommendation, the skills that fit, the summary, the question, the report. Write it once, there. While you work, send no more than one short line about what you are doing.
- **Leave out the question about new versions of uks** at the end of a report. It is about a setting of Claude Code.
- **The survey is written in the chat,** one round per message: questions numbered 1 to 4, answers a to d, each on its own line, and the line that "1b 2a,d 3c" is enough.
- **Look for the block about skills before you send** the message with the three first screens, or without those the summary. Mentioning a skill while you work does not count.

## Calling agents

By calling this skill the user has asked for these agents. You do not need to ask again.

- Use `spawn_agent` with `fork_turns: "none"`, so that the agent starts fresh and does not carry this whole conversation.
- The agent knows nothing about its role. Start the message with this, with the full path filled in: "Read `<full path>/agents/<name>.md` completely and work the way it says. Skip the part between the `---` lines." Then give the task, exactly as `skills/make/SKILL.md` describes: the plan file, the piece, the files, how to run it, the language to answer in, and today's date if it searches the web.
- Every agent except `maker` and `writer` only looks. Add to its message: "Do not create, edit or delete any file in the project." `writer` writes only the one file it was given, and nothing at all when its job is to read.
- Model: `scout`, `plan-checker`, `tester` and `guard` do well on a smaller, faster model. Take a current one from the list `spawn_agent` offers and set the reasoning effort to `medium`. Leave the model out for `idea`, `maker`, `reviewer`, `debugger` and `writer`, so that they run on the user's model. If no list is offered, leave it out for all of them.
- When agents should work at the same time, spawn them one after the other without waiting in between, and only then use `wait_agent`. Give it a long timeout, such as 5 minutes, because it returns as soon as there is an answer. Short waits in a loop only cost tokens.
- To let an agent continue, or to have the same one look at a fix, use `followup_task`. Do not spawn a new one for that.
- An agent cannot spawn agents of its own. If it returns a question, answer it yourself or ask the user.

**If there is no `spawn_agent`,** do the work of each role yourself, one after the other. Read the role's file right before, and for a check read the changed files again from the disk instead of relying on what you remember. Say in the final report that no separate agent checked it.

## Skills

Official means something else here. **Use OpenAI's own skills, not Claude's plugins.** This replaces every part of the files that speaks of the official plugin list, of Anthropic's plugins by name, or of `/plugin install`. Do not recommend or use those in Codex.

- Already there: the skills that come with Codex, in `~/.codex/skills/.system/`. The user's own skills are in `~/.codex/skills/`, `~/.agents/skills/` and `.agents/skills/` of the project.
- To install: OpenAI's plugins, https://github.com/openai/plugins. `codex plugin list -m openai-curated` shows them, and the user installs one with `codex plugin add NAME@openai-curated`. Look at what the skills inside do before you recommend one, and name it only if it would clearly help with this job. The older list `openai/skills` is no longer looked after. Do not recommend from it.
- Pictures you make yourself here, with `imagegen`. That is the first thing to think of where `studio.md` speaks of ways to get pictures: characters, backgrounds, textures, icons and illustrations, in one style. Save each under its final name in the project, and look at it before you order the next. Do not start another Codex from within Codex.
- Use one where it fits a step: `imagegen` for pictures, `build-web-apps` for a screen when the user has no design skill of their own, `game-studio` for a game in the browser, `codex-security` when `guard` found something that needs a closer look. If it is not installed, do the step without it.
- `skills.mjs` and `install-skill.mjs` in `skills/make/scripts/` work here too, the second with `--codex`. They ask skills.sh and GitHub, so run them outside the sandbox, as described below for the browser. `room.mjs` does not: leave it out. Nor do `talk.mjs` and its hook: after a shortening, read the end of the decision file yourself.
- When `scout` is asked to recommend skills, put this in its message: "Look at the skills in the Codex folders and in `openai/plugins` first, then on skills.sh and GitHub for skills that work in Codex. Leave out Claude plugins."

## Looking at a screen

Use `skills/make/scripts/tap.mjs`. It drives an installed Chrome or Edge, taps, types and takes pictures, and works here as it does in Claude Code. In PowerShell, save the steps as a UTF-8 file and pass it with `--script steps.js`. Inside the Codex sandbox the browser starts but opens no page. So ask for permission from the first use on: run the command outside the sandbox and give the reason in one line in the user's language, without the words skill or sandbox, such as "May I open a separate test browser to press through what I built?" The user's own browser is not touched.

**Every run is one more question for the user, so make few.** Put everything you want to press, check and take pictures of into one steps file. Two runs are normal: one after building, one by `tester`. After fixes, one more that covers all of them together. Tell `tester` the same: one run, one file. Do not suggest a rule that allows it for good. The steps are code, and the user should see each run.

If the user says no or nobody can answer, do not look for a way around it and do not build a tool of your own. Write under "Not checked" that the screen was not seen, and go on. Without Node 22, use `tap.ps1` or `tap.sh` as `app-check.md` says. Without a browser, use a browser tool or Playwright if the project has it. `agent-browser`, if the user has it, works here too, for the same parts as in `app-check.md`.
