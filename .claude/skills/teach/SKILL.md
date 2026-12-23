---
name: teach
description: Teach one exam task or basic concept interactively. Use when the learner asks to learn, explain or go over a topic such as 1.1 or "hooks".
argument-hint: "[task id or topic]"
---

Teach: $ARGUMENTS

1. Find the matching lesson in `app/lessons.js`. With no argument, read `progress.md` if it exists and pick the first lesson not marked learned, starting at 0.1.
2. Ask what they already know about it, in one question. Wait for the answer.
3. Explain it in under 150 words with one everyday comparison, pitched to their answer.
4. Show it working. Use a small file or command in this repo when you can, and let them run it.
5. Ask them to explain it back or predict what happens if one thing changes. Correct gently and exactly.
6. Finish with the common trap and one exam-style question you write yourself. Don't reuse `window.MOCK` or `window.CHECK`.
7. Update their line in `progress.md`: `- <id> <title>: learned | shaky, <date>, <what to revisit>`. Then save it as `CLAUDE.md` describes, so it carries over to their other devices.

One step per message. Don't deliver the whole lesson at once.
