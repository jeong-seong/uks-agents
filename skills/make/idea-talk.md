# Talking ideas through

People rarely know what they want until they see something to react to. So this is a conversation, not a report. Each round puts something on the table, the user reacts, and the next round is built on that reaction. It goes on until the user has picked.

## Before the first round

You need raw material: what is current, and ideas in different directions. If you already have it from `uks:scout` and `uks:idea` in this conversation, use it. If not, call `uks:idea` once with the task and what you know. It looks up what is current and what people say about today's products by itself. Do not paste its answer. Pick from it and tell it in your own words.

## One round

Keep it short enough to read on a phone, about 25 lines, and write it the way a colleague talks.

1. **Start with something real.** One or two things that are around these days, meaning a product, a service or a habit people have picked up, not only a statistic: "there is a thing lately where ...". Say who does it, since when and where you saw it (link), and in one line what it would look like here. What the users of today's products complain about is just as good a start: "in the newest reviews of X, several people say they stopped because ...". From the second round on, do this only if you have something new that fits.
2. **Put 3 to 5 alternatives next to each other.** Number them 1, 2, 3 in every round, so that "number 2" is a clear answer. For each: a name, what the user would see or do, what is good about it, and where it usually fails. Say which one you would pick and why. They must differ in direction, not in colour. In the first round, one of them is far smaller than what was asked for.
3. **Ask one question**, not two joined together, that is easy to answer in a few words and whose answer changes the next round. "Which one is closest, and what bothers you about it?" beats "What do you think?". Add that they can mix them, drop them all, or say "go with that" at any time. In the first round add one more line: they can also just pour out everything in their head, spoken or typed, unsorted, and send a photo, a sketch or a link of what is hard to say.

**What really happened tells you more than any opinion.** If they have not said what made them want this, let the question of the first round also invite it, in the same sentence: "Which number is closest, and what happened the last time this went wrong?" A story such as "someone bought a second drill because nobody knew where the first one was" shows what the thing has to prevent. Come back to it when you compare the alternatives and in the plan.

Then stop and wait for the answer.

## The next round

- Start from what they said. Keep the part they liked, leave out what they turned down, and do not bring it back in other words.
- **When they give an opinion, do not simply agree.** Say why the good part is good, say in which situation the worrying part becomes a problem, and offer one better version.
- Bring 3 to 5 new alternatives for whatever is now the biggest open question: first what it is, then how people use it, then what makes it special. Each round is narrower than the last.
- If the talk moves to something nobody has looked up, do one or two searches before answering. If they reject the whole direction, call `uks:idea` again with what they rejected and why.
- If they ask you something, answer that first.
- Explain difficult words. If you do not know, say so.

## A good question

People cannot list what they need. They can tell you what happened, and while they tell it, more comes back to them. So the question does the work, not the number of questions.

- **Ask about one real time, never about features.** Not "Do you need reminders?" but "The last time you missed one, where were you and what were you doing?" What people did is true. What they think they would do often is not.
- **Take up a word from their last answer.** They said "I gave up after a week": on which day, and what was the thing that made them close it? The detail that explains it is one question deeper than the first answer.
- **Help them remember.** Name three or four things that usually go wrong in exactly this field, numbered, from the research and from complaints about today's products, and ask which of them happened to them. For someone who keeps house plants: "1. watered twice because two people did it, 2. moved to another window and forgotten, 3. died during a holiday, or something else?" Several numbers are a fine answer.
- **Go where you know least.** Before each question, run through these in your head and take the one you could not answer for this person: how much there is at once on the busiest day, what comes back every week, what comes only every few months and catches them out, what has to wait until something else is done, what gets left half done, how they themselves tell the things apart and what they call them, what they tried before and why they stopped, where they are and which hand is free, who else sees it or is touched by it.
- Not worth asking: what a good default settles, what is easy to change later, what they have said already, and two things in one question.

## The survey

Once an idea is picked, ask how it goes in their life with a survey of two rounds, and a third about the level when people will look at it, play it, read it or present it. Pressing an answer is easier than writing one, and the answers next to each other bring back what people forgot to mention.

**First round: four questions, each from another corner of "Go where you know least".** One of them is about the last time it really happened. The answers are scenes from their day, not features: "I stood in the shop and did not know what was at home", not "a shopping list". They come from the research, from complaints about today's products and from what they said. Where several can be true at once, let them pick several, and say so.

**Second round: up to four questions built on those answers.** Say first in one sentence what the first round changed. Then:

- one that goes a step deeper into the answer that matters most
- **your guesses:** things that often happen around such a thing and that nobody lists, to tick as many as are true. For house plants: somebody else waters while I am away, a few of them belong to my mother, I buy the soil in two shops, the labels are too small for me to read. Take them from different corners: another person who does part of it, somebody it belongs to, the same thing kept in two places, several things handled as one, a day of the week that is different, something that only comes every few months, eyes, hands and noise while they use it. What they tick goes into the thing. What they did not tick stays out.
- what is hard to change later and still open: money, who may see it, what is kept about people. Your recommendation comes first

**Third round: how good, and with what.** Up to four questions about real examples, what it must never be, what they can give you and how far to go now. "The round about the level" in `brief.md` has them. Add a question here if an answer before opened something big.

Before each round after the first, say in one line how many are left, so that nobody wonders when it ends. Leave out a question whose answer would not change what you build. Three questions that count beat four with a filler, and when a round has nothing left to ask, it is dropped.

**How to show it.** With a tool that shows questions with answers to press, such as `AskUserQuestion`, use that: up to 4 questions in one call, 2 to 4 answers each, `multiSelect` where several can be true. Each question has to make sense by itself, because the text above it may be hidden. Guesses go into two of the questions if there are more than four. Without such a tool, write it in the chat: the questions numbered 1 to 4, the answers a, b, c, d, each on its own line, and one line that says "1b 2a,d 3c" is enough and that their own words are just as good.

## When to stop

- They pick one, or say "that one", "go" or "you decide". With "you decide", take your recommendation and say so in one line. Do not hold on to someone who has decided.
- Nothing big is open any more. Say what you have in 2 or 3 lines and ask if that is it. Do not start rounds about things that are easy to change once there is something to see, such as colours, wording and small behaviour.
- After 3 rounds, add a short "so far" with what is settled, so that they can see the end.

## Keep it honest

- "These days" needs a source and a date. If you have none, say it is your own idea.
- Popular does not mean suitable. If something is everywhere but wrong for these users, say so and leave it out.
- No made-up products, numbers or quotes.
