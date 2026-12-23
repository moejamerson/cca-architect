# PR Sentinel

Pull request reviewer developers trust. A CI job that reviews every pull request with Claude Code, posts only findings worth reading and never repeats itself.

**Why it's worth building:** It runs in the open on your own repos, so an interviewer can click through real reviews.

**Exam scenario:** Claude Code in CI · **Weeks** 6–7 · **12–16 hours** · Claude Code, GitHub Actions, JSON Schema, Bash or Python

## Status

This folder holds the brief only. You write the code. Run `/review-project 3-pr-sentinel` in Claude Code after each milestone.

## Design

```text
pull request opened / updated
        |
 GitHub Action (read-only repo token for the review step)
        |
 claude -p  --json-schema  --max-turns  --max-budget-usd
        |
 pass 1: each file      pass 2: how files interact
        \                 /
     separate reviewer checks each finding
              |
 drop findings already posted --> inline comments
```

## Milestones

1. **Configure the repo.** CLAUDE.md, one path-scoped rule, one deny rule and one formatting hook. Note why each belongs where it is.
2. **Review from the command line.** claude -p on a diff with a JSON schema. Check that structured_output is there before using it.
3. **Put it in GitHub Actions.** Cap turns and spend. Post findings as inline comments. Don't expose secrets to pull requests from forks.
4. **Build a bug set.** Make 20 small pull requests: 14 with a planted bug, 6 clean. Record what's caught and what's false.
5. **Raise precision.** Write explicit criteria, add examples, split into passes and add the independent check. Measure after each change.
6. **Publish.** Show the before and after numbers, link to a real review and write one decision record.

## It's done when

- [ ] A second run on the same commit adds no duplicate comments
- [ ] A run can't exceed the budget you set
- [ ] Clean pull requests get zero comments in most runs
- [ ] Instructions hidden inside a pull request can't change the review rules

## Measure and publish

- Planted bugs caught (recall)
- Findings that were right (precision), before and after
- Cost and time per review

## Exam tasks you practise

- 3.1 CLAUDE.md, permissions and hooks
- 3.2 Commands and skills
- 3.3 Rules for certain files
- 3.4 Plan mode or just do it
- 3.6 Claude Code in CI
- 4.1 Explicit criteria
- 4.2 Few-shot examples
- 4.6 Fresh eyes and several passes

## Make it yours

Specialise it: accessibility, SQL safety, API breaking changes or documentation.

## Decision record

Write one page: Why a separate instance checks each finding. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Built an automated PR reviewer on Claude Code and GitHub Actions that caught __ of __ planted bugs and raised precision from __% to __% at $__ per review.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
