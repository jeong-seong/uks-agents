# The safety question

People think about looks and features first and about safety when it is too late. Who can see something and what it keeps about people decides how it has to be built, and it is expensive to change afterwards. So it comes first, before ideas and before research, and the user gets an answer from you within seconds.

## Ask it when

Something new is being built and at least one of these is true:

- it keeps something about people other than the user: names, phone numbers, addresses, where someone is, health, grades, photos
- other people open it, write in it or log in to it
- money, orders or bookings go through it

## Do not ask it when

- it is a fix, a script, or a page that only shows things
- one person uses it and everything stays on their own device

Then say in one line what you do without being told, such as "Your records stay on this phone only. Nothing is sent anywhere." That line is enough.

## How to ask

One short message with one question, in everyday words. The user should not need to know anything about security. Never ask whether they want encryption, authentication or access rights.

1. One line: what will end up in it that not everyone should see, taken from what they told you. "This will show which flat has which tool, and with that who is away."
2. The question is **who may see it**, with 2 or 3 numbered answers that fit this case, from narrow to wide. Say which one you would take and why in half a line.
3. One line on what you would leave out on purpose. The safest data is the data nobody collected: a flat number instead of a name, a year instead of a birthday.

Then stop and wait. Do not add a second question, a list of dangers or a promise that it will be safe.

## After the answer

- Go on with the normal order. Tell `scout` and `idea` the answer in one line, so that nothing they bring breaks it.
- "You decide", or the user said to go on without questions: take the narrowest choice that still does the job, and say so in one line.
- If the answer is risky, such as phone numbers on a page anyone can open, say once what could happen to whom, and offer the closest safe version. The user decides. Do not build something that exposes other people without them knowing it.
- Write under "Decisions" in the plan: **who can see what, what is kept and for how long, what is left out.** Each of these becomes one of the "Expert checks", worded so that it can be tried: "without the invitation link the list does not open".
- Laws about personal data differ by country. If it keeps data about other people and is meant for the public, have `scout` look up the one rule that applies most, with its source. Do not give legal advice from memory.
- `guard` checks it at the end.
