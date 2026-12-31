# New feature

For something new, and for "thorough". `brief.md` says how a rough wish becomes a full order, and this file says when. `SKILL.md` still holds: the expert checks, how to call agents, what to do when something has to be fixed, and the end. `${CLAUDE_SKILL_DIR}` is the folder of this file.

**What goes into something new:** everything that was asked for, what `app-check.md` asks of it, and at most two extras that people clearly miss in things like this. Every further idea is one line under "Not doing this time", and the user picks. Each extra needs its own rules, screens and tests, and the main thing gets less care. For a situation that hardly ever comes up, such as the same page open in two windows, take the simplest rule that loses nothing, in one line.

## 1. Research

If `scout` is not needed, read the related files yourself and go on. If it is, call `uks:scout`. Decide on 2 to 4 things you want to know and the folders to look in, and pass them on. If one of the "Expert checks" for this field needs confirming, ask that too. **When something new for people to use is planned, always find out what is current:** what people expect today, what good recent products do, and which tools are up to date. Ideas and plans from memory alone are often a few years old. If the user has already said what goes into it, ask `scout` one question: what people expect today from this kind of thing. **In a field you do not know well, or where the finish decides, such as a game, a film or a deck for investors, ask for the craft as well:** the methods with their names and numbers, and the usual mistakes. **When people will look at it, play it, read it or present it, always ask for two or three really good examples with their links:** stop 2 shows them. If there are none by then, open some yourself first. Read the design skill, `ai-look.md` and, if there is something to press, `app-check.md` in the same message as the call, so that nothing waits. For "thorough", split it into code research and outside research and call both at the same time. Skip this if you already did the research in this conversation. One call to `scout` is normal.

**If it is still open what to build, call `uks:idea` alone.** The user is waiting for the first answer, and `idea` finds out by itself what is current in the field and what people say about the products they use today. Call `scout` in the same message only for facts the plan will rest on, at most 2, such as a law, a price or a limit of a service. Tell it that `idea` covers the trends and the reviews and that a short answer is enough.

**Skills are looked up once, when it is settled what gets built, and before anything is drawn.** Go through the parts of this job one after the other: the look, motion, how it feels on a phone, charts, wording, the tools and services it is built with, and checking it. For each part that this job really has, note the best skill, **and the connected service (MCP) that holds or makes what this part needs,** such as their design file, table or database. Your own list hides many skills and knows none outside, so look with the script:

- `node "${CLAUDE_SKILL_DIR}/scripts/skills.mjs" <words for the kind of work>`, such as `website design` or `game sound`, shows what fits, installed or not. Never a name or project text: the words go to skills.sh.
- The same with `--open <three or four names> --for <words>` shows what each really says. **The words are what this job turns on,** such as `illustrat photo drawn` when there are no photos: a skill that forbids exactly that drops out, however good it is. **Do this for the part that decides most, usually the look, also when you know one of them well,** and with one that is not installed if any fits. Without Node, open the `SKILL.md` files and give `scout` the search outside.
- Take the one that says the most useful and concrete things for this very job, not the famous one. If two are equal, take the installed one. Fill in "Skills compared" in the plan.

A part that needs nothing special gets no skill.

**A page that needs a real browser.** If `scout` or `idea` names one, and what stands there could change what gets built, and you have browser tools, ask the user in one line, together with your next question: which page, what you hope to find there, and that it would open in their own browser, where they are signed in. After a yes, open that one page, read it, and touch nothing else on it. Do not sign in anywhere, and do not use this for sites that refuse automatic reading, such as Reddit. Without a yes, go on without the page.

**Once it is settled what gets built, start the plan file with nothing but the four lines of "What the user answered" and the line "Skills compared", still empty,** and fill in each one when its time comes. **Start the decision file of the template in the same message.** The rest waits for the decisions, or it gets written twice. Only for "thorough", save the research right away.

## 2. Discussing ideas and deciding

**There are four stops. At each one you ask, and wait for the answer:**

| Stop | What the user decides there | How |
|---|---|---|
| 1. Their life | who uses it, and what really happens around it | point 4 |
| 2. The level | which real example comes closest, what it must never be, what they can give and which tool on their computer helps, how far to go now | point 4 |
| 3. The pick | one of three first screens, and the skills and connected services | points 3 and 7 |
| 4. The yes | the short form of the brief | point 8 |

- **Only the user's own "you decide" takes a question away,** and only the one it answers. Take your recommendation there. The other questions of that stop are still asked. Only if they said it about everything, such as "go on without questions", does it cover all four stops.
- What they have told you already is not asked again. The stop asks the rest.
- Stops 1 and 2 never share a message, because the answers to the first change what the second offers. **For a single page, 3 and 4 are one message:** the short form of the brief stands with the three screens, and you say there and on the button (the second phrase of `show.mjs`) that the one they pick gets built.
- **While one of the four lines in the plan is empty, nothing gets built:** go back to that stop.

1. If it is still open what to build, pass the task and the conditions to `uks:idea`, together with research you already have.
2. **Then talk it through with the user, round by round.** Read `${CLAUDE_SKILL_DIR}/idea-talk.md` and work by it: something current that fits, 3 to 5 alternatives, one question, then the next round built on the answer, until they pick. Do this as a specialist in that field, and do not just hand over a list. If the user said to go on without questions, take your recommendation and say so in one line. What comes out of the discussion is the user's decision. If they went on without answering a question that could change what gets built, repeat in one line what you assumed.
3. **Show the user once which skills fit, and let them choose:** in the message with the three first screens (point 7), or without those in the summary (point 8). The talk about ideas is about the idea alone. They stand in a block of their own, the last thing before the questions, never inside another paragraph:

   > **Skills for this work**
   > `name`, installed (recommended): the part it is for and what this thing gets out of it
   > `the next one you opened`, installed: what it would do better here, and why it comes second
   > `owner/repo/skill`, not installed (only if one is worth it): what it does that the others do not, installs, stars, last change
   > `service`, connected (only if one fits): what you would read or make there for this work
   >
   > Go with the first (recommended), another one, or none?

   - The ones you compared first, so that there is a real choice. Then up to four more, a line each, for other parts, and only those this thing clearly gains from. If none fits, the block says so in one line and asks nothing.
   - The question stands next to the one this message asks anyway. With a tool that shows answers to press, put both into one call. If they do not answer it, go with your choice of skills. **A connected service is read only after a yes to that service.** No answer, "you decide" and "go on without questions" are not that yes.
   - **One that is not installed:** when they pick it, `node "${CLAUDE_SKILL_DIR}/scripts/install-skill.mjs" owner/repo/skill` shows what would come in and saves nothing. Read the passages it names, say in plain words what stands out and where it would go, and ask. **Only a yes after that lets you run it with `--yes`,** because it holds instructions written by someone else. Without a yes, go on with what is there. If none was worth showing, say so in half a sentence.
4. **Stops 1 and 2 are a survey, once the idea is picked.** An idea says what the thing is. It does not say what happens around it every week, and that is where such things fail later. Read "The survey" in `idea-talk.md` and work by it. It comes before any screen or summary, also when the idea sounds clear to you. It is there to fill the ten lines of the brief: a question that fills none of them is left out.
   **Between the stops you decide,** such as wording, layout and small behaviour, and write it in the plan under "Decided without asking". The user reacts to it in step 5.
5. **Decide yourself how much checking the work gets, and do not ask.** Someone who wants a thing built cannot know this, and the question only stops them. What they said goes first, such as "just a draft", "quickly" or "꼼꼼히".
   - **Careful**, which is "Thorough" below: people will come back to it, such as an app with saved data or several screens, or a mistake costs money, touches other people's data or cannot be undone.
   - **Quick**, where you build it, one agent reviews it and it is tried out once: a single page, a small tool, a draft, something to try out an idea.
   Say which one and why in half a sentence when you show what you will build.
   **Quick saves checks, never quality.** The design, the wording and the finish are the same in both. People see the first version and then want it nicer: take that as the next step of the same work. Go on from what is there and look at the screen for two or three more rounds. Never start over for it.
   If the work turns into something else on the way, such as payment or other people's data coming in, or the same fault coming back after a fix, switch to careful for the rest and say so in one line.
6. If there are several ways to build it, compare 2 or 3 with their pros and cons and recommend one. `maker` cannot ask the user, so settle everything it needs here.
   - If there is a screen or text for people, settle the design direction too. Read part 1 of `${CLAUDE_SKILL_DIR}/ai-look.md`, then write what people will see: one thing that could only belong to this product, how the product itself is shown, and what each part of the page looks like. "Clean and modern" is not a direction. Describe what to make, not a list of things to avoid. Settle the idea, the facts and the order. Leave drawing details, spacing and sizes to `maker`, who can see the screen while working, and say so in the plan.
   - **What they want it to feel like, and which photos they have,** comes from stop 2. Draw the first screens in the direction they picked there.
   - **Pictures, characters, sound or 3D:** do not make do with rough shapes. Part 1 of `${CLAUDE_SKILL_DIR}/studio.md` shows the ways to get them. Choose what fits this work and this computer, and settle it here, because the layout depends on it.
7. **If there is a new screen, let them pick from three first screens** before you ask for the yes. People who cannot describe what they want recognise it at once when they see it.
   - Write `1.html`, `2.html` and `3.html` into a new temporary folder outside the project, all three in one message. Each is the whole first screen in its real size with this person's own things in it, at the moment they will open it most, drawn in the design direction. They differ in **what the eye meets first and how it is used**, never only in colour. Keep each under about 120 lines: this is about the arrangement, and the finished screen goes well beyond it.
   - Give each a `<title>`, a `<meta name="description">` with one line on what is good about it and what it costs, and the one you recommend `<meta name="pick" content="yes">`.
   - Run `node "${CLAUDE_SKILL_DIR}/scripts/show.mjs" <folder> --words "..."` **in the background**, with the five phrases in the user's language as the top of the file shows, and `--wide` for a website. It opens their browser. Say in the chat in one line each what the three are and which one you would take, that they can press one or simply write the number, and below that the block with the skills (point 3). Then stop. The script ends by itself when they press and tells you what they picked: go on from there without asking again. If they answer in the chat first, stop the script.
   - Without Node, copy `scripts/three.html` into the folder and open it in their browser. It shows the three with big numbers, and they write the number in the chat. If they are not at this computer, send them a picture of the three with the tool the app has for that, or describe them.
   - What they picked and what they wrote goes into the plan, with the path of the picked file for `maker`. The other two go under "Approaches not chosen".
8. **Show the short form of the brief,** as `brief.md` says under "Write it and show it", with the block of the skills (point 3) if they have not seen it yet, and get a yes. Leave out the small decisions. If they answer with something new instead of a yes, more is likely missing: say how it changes the plan and ask once more before you start.

**Before the yes at stop 4, nothing in the project is created or edited except the plan, its decision file and a skill they had you install.** Picking an idea is not that yes. It means the user saw what will be built, with everything that is hard to change later.

## 3. Plan

**Take your time here.** What the plan leaves open gets built the short way, and it shows on the third day. Ten more minutes of thinking are cheaper than building it again. Save time later, by not checking the same thing twice, never here. The scope stays as agreed. What is in it gets settled completely:

- **What the thing knows from the start.** Write the whole table: every item, category or case these users will really meet, with its own values, in the order they meet it. A handful of examples plus one value for "everything else" is the usual way an app goes wrong on ordinary things.
- **What it learns.** What the user typed, chose or corrected once: where does it come back, and for how long?
- **What the screen says in every state:** none, one, many, due now, later, overdue, postponed, corrected, waiting, and the wait is over. The exact words, with one worked example with real dates or numbers.
- **What it refuses,** and what it says then.
- **The day something is added or changed.** People often enter a thing right after they have done it, so one whose time today is already over can still be marked for today. One that is already marked and then moved to another time stays marked, and the new time starts the next day. Where doing it twice or not at all does harm, such as medicine, money or a locked door, choose the rule that never asks twice, and show what is unclear instead of hiding it.
- **Every limit,** such as four entries or twelve letters. It lies far above what this user could ever reach, and the screen says so before something is cut off. A limit chosen because four fit nicely on the screen is the first thing they run into.

1. Write the rest of `docs/plans/YYYY-MM-DD-name.md` in one go when the decisions are made. The template is `${CLAUDE_SKILL_DIR}/plan-template.md`. If you will build it yourself in one piece, keep it short: what the user answered, the brief, the decisions, the expert checks, the design direction and "done means", and for something people come back to every day also "Rules" and "One normal week". It is there for the reviewer and for picking the work up later, not for you. If the user asked for the plan itself, or someone else will build from it, write everything that person would otherwise have to guess. Then the user is the reader: put on top, in their words, what they get, what they have to do themselves and what happens in which order, and leave out the log, the names of agents, skills and tools, and headings that mean nothing to them. "Piece 1" becomes the name of what is finished after it. Say the same thing only once. If they asked for a tool and you recommend starting without one, write down as well what the tool would look like, so that their wish is not lost.
2. **Work for several sittings or several trades** is divided as `studio.md` says: one part at full quality first, then part by part. For everything else, one piece is normal. Split into 2 only if the work is too big to review at once, and into 3 only if there are three parts that can each be used alone. You decide this yourself, without asking. What fits into one file and belongs to one person stays one piece, also when you judged it "careful". Make it 2 when the work is careful and a wrong calculation costs money, other people's data is in it, or the parts live in different files, and also when the user said "thorough" or "꼼꼼히" in their own words: first what can be tested without a screen, such as calculations and checking saved data, then the screens. A piece is something that can be checked on its own.
3. **What you are least sure of comes first.** If everything depends on something nobody has tried, such as whether a link opens inside the chat app people use or whether a service allows it for free, the first step is a tiny try-out of just that, before the rest is built. Say what happens if it fails. If people will share things, money or work with it, the plan also says what happens when something breaks, gets lost or nobody records it.
   For each piece, write "done means" so that it can be run and seen. Every one of the "Expert checks" has to be part of some piece's "done means".
4. **Live through one normal week in the plan,** in about five lines, with what this user would really put in: a dozen things from their life, not the three examples from the talk. Count the taps on the busiest day. Whatever they would type again every week gets offered instead. Then look at the third and the tenth day: is what the screen says true for every single one of the dozen? Change the plan until it is.
5. While writing, read it as someone who was not part of this conversation: is there anything they would have to guess, two places that disagree, or one thing with two names? What happens with empty, wrong or very long input, with a failure halfway, and on the second day of use? Settle it in the plan with the simplest rule. This takes the place of `plan-checker` when that is not needed.
6. If `plan-checker` is needed, pass it only the path of the plan file. Do not call `uks:maker` until the answer is back. It gives you a sentence for each finding. Put them into the plan in one edit, change only what you disagree with, then start building. Called together, the builder would work from the uncorrected plan. Do not have the plan checked again after correcting it.
7. If what it found changes something the user approved, ask the user.

## 4. Build

**One piece: build it yourself.** Read `${CLAUDE_SKILL_DIR}/../../agents/maker.md` first and work the way it says. Use the skills listed in the plan through the `Skill` tool.

- Behaviour: all tests in one edit, see them fail, then all the code.
- A screen: write the whole page in one go, with the drawings in it. Put the effort into the one picture people see first, and make the others simpler in the same style. Then take one phone and one wide picture in the same command, look at both, and fix everything you see in one edit. Do that twice at most. After that the user looks at it.
- Something to press, such as an app, a form or a game: read `${CLAUDE_SKILL_DIR}/app-check.md` before you write the code, and build so that every line of it that applies holds. Then do the main thing the user came for once from an empty start, restart, and take the pictures with believable content in them. All of that is one run of `scripts/tap.mjs` with no more than about 10 checks. **Leave the rest of the list to `tester`.**
- Pictures of a page come from the same tool: `node "${CLAUDE_SKILL_DIR}/scripts/tap.mjs" index.html -` with steps on standard input. Without Node, `app-check.md` names the two files that do the same. Only without Chrome or Edge on the computer, use a browser tool. Never write a browser script of your own, and put every other throwaway script in a temporary folder.

**2 or more pieces:** call `uks:maker` for one piece after another. At the same time, they would edit the same files and clash. Only pieces with a folder of their own each, whose meeting points stand in the plan, may be built side by side, three at most. Tick off finished pieces in the plan file, and bring "Where it stands" up to date in the same edit.

## Thorough

**Thorough means that more eyes look at the same thing. The thing itself does not get bigger.** The plan is as long as its rules and tables need, and has no other text in it.

- Research and ideas run at the same time: two `scout` and `idea` in one message.
- **Nobody waits for a review.** When a piece is done, copy its files to a temporary folder. Then call `uks:reviewer` on that copy and send the next piece to `maker`, both in one message.
- **The look and the checks go on at the same time.** For the piece with the screens, tell `maker` to look at its first pictures, fix what is broken, and report as soon as everything can be pressed and is still there after a restart. Copy the files then. In one message, call `reviewer`, `tester` and `guard` on the copy, and send `maker` on to polish the look in the real files, for as long as it gets better, two rounds as a rule. Tell `tester` that the look is still being worked on. When both are done, everything the checks found goes to `maker` in one go. Look at the last pictures yourself and show them as in step 5.
- A first piece whose rules and examples all stand in the plan goes to `maker` with `model: "sonnet"`, also when it is about money. The tests show whether it is right.
- Fixes and the next piece go to the `maker` that built the last one, with `SendMessage`. It knows the files. What the review of an earlier piece found goes to it as soon as it is done, named by function and not by line, because the lines have moved. If the review shows that the piece was built on a wrong idea, stop `maker` and tell it first.

## 5. Show it and ask

Before the checks, show the user what was built, because people can say what they want much more easily when they see it.

- With a screen: a screenshot, wide and at phone size, and how to open it. Without one: the command to try and its real output.
- List what you "decided without asking" in 2 to 5 short lines, in plain words.
- Hold it next to "The bar" yourself first, and say honestly where it does not reach it yet.
- Ask one question: what bothers them, or what should be different? If one decision matters most, ask about that one and say what you would do.
- Make the changes the user wants, or pass them to `maker` if it built that piece, and show it again. Go on when the user is happy. These changes do not count as rounds of fixes.
- Skip the question if nothing was decided without asking and there is nothing to see. If the user said to go on without questions, do not stop here. Put the list in the final report.

## 6. Check

For "thorough" this has already happened, on the copy: what has changed since, other than looks, goes to `reviewer` once more, and to `guard` or `tester` if it touches their part. Otherwise, call `uks:reviewer` and, if needed, `uks:tester` and `uks:guard` **in one message, so that they run at the same time**. `reviewer` reads and `tester` presses. **For something that keeps or counts data, call two testers in that message,** one told "first round" and the other "second round". They check the same as one would, in about half the time. When `tester` looks at a screen, tell `reviewer` to leave the look to it. Tell `tester` which screenshots exist already, so that it does not take the same ones again. Collect everything they found and fix it in one go, or send it to `maker` if it built that piece.

## 7. Wrap-up

Follow "At the end" in `SKILL.md`.
