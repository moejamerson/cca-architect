# Zero to Claude architect

My study path for the Claude Certified Architect – Foundations exam (CCAR-F), and the projects I'm building along the way.

## Projects

| Project | What it shows | Status |
|---|---|---|
| [ResolveDesk](projects/1-resolvedesk/) | A support agent that can't break refund policy | Not started |
| [RepoScout MCP](projects/2-reposcout-mcp/) | An MCP server that explains a codebase | Not started |
| [PR Sentinel](projects/3-pr-sentinel/) | A pull request reviewer developers trust | Not started |
| [LedgerLift](projects/4-ledgerlift/) | Invoice extraction that admits doubt | Not started |
| [SourceTrail](projects/5-sourcetrail/) | A research team that shows its sources | Not started |
| [TeamReady](projects/6-teamready/) | A Claude rollout kit for one company team | Not started |

Update the status as you go. When one is finished, link to its own repository and add its headline result.

## Study

**In the browser:** open `app/index.html`. It has lessons, a check-up that builds a study list, practice, a timed mock, flashcards and project checklists. Progress is saved in that browser. The tutor and progress sync work only in the claude.ai version.

**In Claude Code:** run `claude` in this folder, then:

- `/teach 1.1` to learn a topic step by step
- `/quiz 2` to be tested on a domain
- `/review-project 1-resolvedesk` for feedback on a project

These are also working examples for Domain 3. Read `CLAUDE.md`, `.claude/rules/`, `.claude/skills/` and `.claude/settings.json` when you reach weeks 6 and 7.

**On a phone:** open the study app's claude.ai link, or start a Claude Code session on this repo from the Claude app and use the same commands. `/teach` and `/quiz` push `progress.md` to `main`, so you can carry on from another device. On your computer, run `git pull` first.

## Plan

| Weeks | Learn | Build |
|---|---|---|
| 1–2 | Basics: APIs, tokens, JSON, tools, MCP, Claude Code | Set up, first API call |
| 3–4 | Domain 1: agents and orchestration | ResolveDesk |
| 5 | Domain 2: tools and MCP | RepoScout MCP |
| 6–7 | Domain 3: Claude Code | PR Sentinel |
| 8–9 | Domain 4: prompts and structured output | LedgerLift |
| 10–11 | Domain 5: context and reliability | SourceTrail or TeamReady |
| 12 | Mock exam, weak spots, second mock | Polish your profile |

About 8 hours a week.

## Before you book

Registration is reported to be limited to people at Claude Partner Network organisations who use a company email. [Check your eligibility](https://anthropic-partners.skilljar.com/page/certification-eligibility) and download the current exam guide there.

---

Unofficial. Not affiliated with or endorsed by Anthropic. Questions are original practice items, not real exam questions. The app uses the Hanken Grotesk font under the SIL Open Font License (`app/FONT-LICENSE.txt`).
