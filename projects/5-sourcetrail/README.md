# SourceTrail

Research team that shows its sources. A coordinator and its subagents research a question and write a report in which every claim can be traced to a source, a date and a quote.

**Why it's worth building:** Your capstone. It combines orchestration, tools, error handling and reliability, which is what an architect is hired for.

**Exam scenario:** Multi-agent research · **Weeks** 10–11 · **14–18 hours** · Python, Claude Agent SDK

## Status

This folder holds the brief only. You write the code. Run `/review-project 5-sourcetrail` in Claude Code after each milestone.

## Design

```text
question --> coordinator (plan, scope, check gaps)
               |        |          |
            searcher  searcher   document reader     (parallel)
               \        |          /
             claims.jsonl: claim, quote, source, date
                        |
                   synthesiser --> report + coverage gaps
                        |
             coordinator: enough? if not, targeted search
```

## Milestones

1. **Coordinator and one subagent.** Pass everything the subagent needs explicitly. Log what each one receives.
2. **Claims file.** Each finding holds a claim, a quote, a source, and publication and collection dates.
3. **Parallel research.** Split into distinct subtopics and start them in a single turn. Measure the time saved.
4. **Break it on purpose.** Make a source time out. Report what failed, what was tried and what's missing, and carry on.
5. **Gap checks and recovery.** Let the coordinator send targeted follow-ups. Save progress so a stopped run can resume.
6. **Publish.** Three sample reports, a comparison with a single agent and one decision record.

## It's done when

- [ ] Every claim in a report resolves to a stored quote
- [ ] Conflicting figures both appear, each with its source
- [ ] A failed source shows up as a stated gap
- [ ] A run stopped halfway can resume without starting over

## Measure and publish

- Claims supported by their quote, from a hand check of 50
- Time and cost: single agent, sequential and parallel
- Subtopics covered against your own checklist

## Exam tasks you practise

- 1.2 Coordinator and subagents
- 1.3 Spawning subagents and passing context
- 1.6 Breaking work down
- 1.7 Resume, fork or start fresh
- 2.3 The right tools for each agent
- 5.1 Keep the facts that matter
- 5.3 Passing errors up the chain
- 5.4 Long sessions in big codebases
- 5.6 Sources and conflicts

## Make it yours

Aim it at one subject you care about, and include a report you'd really want to read.

## Decision record

Write one page: When one agent beats several. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Designed a multi-agent research system in which __% of claims traced to a verifiable quote; running subagents in parallel cut completion time by __%.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
