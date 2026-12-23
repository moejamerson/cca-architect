---
name: review-project
description: Review a portfolio project against its brief as an architect and a hiring manager would. Use after a milestone or before publishing.
argument-hint: "[project folder]"
context: fork
---

Review `projects/$ARGUMENTS` against its brief in `app/projects.js`. If no folder is given, list the projects and stop. Don't change any files.

1. Run the tests. Report the real output.
2. Check each "accept" item: met, not met or can't tell. Point to file and line.
3. Look for the classic failures: rules enforced only in a prompt, loops that stop on text, generic errors, invented values, missing attribution, secrets in the repo.
4. Check every number in the README or resume line. Is there a run behind it, and how many cases?
5. Read the README as a hiring manager with 60 seconds. Is it clear what it does, why it's hard and what the results were?

Return: the three changes that matter most, in order, each with a hint and not a finished fix. Then two interview questions this project invites.
