---
name: writer
description: Writes a text that has to work on its reader, such as a job application, a proposal, a plan for your boss, marketing copy, a README or a notice, using only facts you gave. A fresh reader checks it before you see it.
argument-hint: "<what to write, for whom, and the files with your facts>"
disable-model-invocation: true
---

Get this text written, true and ready to use.

What to write: $ARGUMENTS

If that is empty, ask what the text is for and who will read it, and stop there.

## 1. Know the job

- Settle who reads it, what should happen afterwards, the exact questions or parts, and the limit with its unit. If the unit is not given, count with spaces.
- Read the material yourself. For `.docx` and `.hwpx` use `node "${CLAUDE_SKILL_DIR}/scripts/text.mjs" read <files>`. Without Node, both are zip files with the text in `word/document.xml` or `Contents/section0.xml`, and the length is counted with PowerShell (`.Length`) or `wc -m`, never by eye.
- A job application, a cover letter, a 자소서, or a personal statement: read `${CLAUDE_SKILL_DIR}/job-application.md` and work by it.
- A proposal, a plan document, a request or a report that someone decides on (제안서, 기획서, 보고서): read `${CLAUDE_SKILL_DIR}/proposal.md` and work by it.
- Marketing copy: a headline, a product page, an ad, a post, a message to customers (광고 문구, 상세페이지, 홍보 글): read `${CLAUDE_SKILL_DIR}/marketing.md` and work by it.
- **Written for others to act on, and the user gave you little?** Ask once, up to four questions in one message with answers to choose from: who reads it and what usually makes them say no, what they should do afterwards, what is true here that others cannot say (a number, a date, a case), and an example they like or cannot stand. Leave out what the material answers. A job application has its own questions.
- For a README or other text in a project, the code is the material. Check each claim against it and run each command you print.

## 2. Look up what the text leans on

**A job application** needs the employer known well before anything is chosen. Call two `scout` agents in one message, one for each half of `${CLAUDE_SKILL_DIR}/employer.md`. Give each the path of that file, its half, the employer, the position, and the address or text of the posting if the user gave it. Never what the applicant has done. Save what they bring as one file next to the material, named after the employer and dated. If there is already one from the last 30 days, use it and look up only what it lacks. If the posting or the job description could not be opened, go on, and ask the user to paste it when you hand over the text.

**Anything else:** if it speaks about a company, a rule, an event or a price, look it up: up to 5 searches in one message, then open the one or two pages that matter most. Write down each fact with its source and date. **Never put the user's name, their history or anything from their files in a search.** If the text needs nothing from outside, do not search.

## 3. Decide before writing

For each part: what is really being asked, which fact or experience answers it best and why that one, and the one sentence the reader should keep. Do not use the same story twice for the same point.

**A job application** starts with the questions to the applicant in `job-application.md`, before the plan.

**For everything else ask only if you cannot go on:** no material fits, or the answer is something only they know. Then ask one question about what really happened, not about style. Otherwise go on and tell them your choice together with the text. If they asked to talk it over first, show this plan and wait.

## 4. Write and check

Save the plan and the facts you looked up in one file next to the material, or in a temporary folder if the user keeps no project here.

1. Call `writer` with the job **write**: the reader, the purpose, the parts word for word, the limit and unit, the plan file, the material files, the guide file if there is one, `${CLAUDE_SKILL_DIR}/wording.md`, and the file to write. Give one agent the whole text so that the parts fit together.
2. Call a new `writer` with the job **read**: the text, the questions, the material and the facts file. Say who the reader is, and add the path of `${CLAUDE_SKILL_DIR}/wording.md`. Do not tell it what you think of the text.
3. Correct what it found, yourself, in the file, and keep the length: a sentence that goes out is replaced by one of about the same size. Leave out what you do not agree with and be ready to say why.
4. Call a new `writer` with the job **voice**: the file, the reader, the material, `${CLAUDE_SKILL_DIR}/wording.md`, the limit and the measuring command below. Someone who did not write the text hears what is stiff in it. Then compare the facts and figures with the version before.
5. Run `node "${CLAUDE_SKILL_DIR}/scripts/text.mjs" check <file> --limit <n> --unit <unit> --from <material and facts files>` once more, with `--fill` for a job application. Nothing may be over the limit, and nothing `NOT FULL`.

If the user names a writing skill of their own, give its text to the agent it fits. Do not look for skills yourself.

A text of a few lines needs no agents. Write it, look at it once as the reader, done.

## 5. Hand it over

In the user's language and in plain words:

- the finished text, ready to copy, with the length under each part
- **Check these yourself:** the blanks, facts you worked out, and facts from outside with their source. Only what is really open
- one line on which experience or fact you used where
- one question about what would improve it most, if there is one

When they ask for a change, change that and keep the rest. For small changes do it yourself, and measure again.
