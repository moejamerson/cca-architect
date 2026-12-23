---
name: quiz
description: Quiz the learner with exam-style scenario questions, one at a time. Use when they want to be tested or to practise a domain.
argument-hint: "[domain 1-5, task id, or blank for weak spots]"
---

Quiz scope: $ARGUMENTS. If that's blank, use the topics marked shaky in `progress.md`, or a mix weighted 27/18/20/20/15 across the domains.

- Write five new questions from the lessons in `app/lessons.js`. Don't use or paraphrase `window.MOCK` or `window.CHECK`: it would spoil their mock exam and check-ups.
- Each is a short situation where something is going wrong, with four options of similar length and one best answer. Vary the position of the correct answer.
- Ask one question per message. Don't hint at the answer.
- After each reply: say if it's right, name the root cause, and say why the most tempting wrong option fails. If they were right for the wrong reason, say so.
- At the end give the score, the one idea to revisit and the lesson id. Update `progress.md` and save it as `CLAUDE.md` describes.
