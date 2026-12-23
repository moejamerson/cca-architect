# Projects

Build ResolveDesk first. Three finished projects with measured results beat five half-built ones.

| Project | What it is | Exam scenario | Weeks | Comes with |
|---|---|---|---|---|
| [ResolveDesk](1-resolvedesk/) | Support agent that can't break refund policy | Customer support agent | 3–4 | Starter code and tests |
| [RepoScout MCP](2-reposcout-mcp/) | MCP server that explains a codebase | Developer productivity | 5 | Brief only |
| [PR Sentinel](3-pr-sentinel/) | Pull request reviewer developers trust | Claude Code in CI | 6–7 | Brief only |
| [LedgerLift](4-ledgerlift/) | Invoice extraction that admits doubt | Structured data extraction | 8–9 | Brief only |
| [SourceTrail](5-sourcetrail/) | Research team that shows its sources | Multi-agent research | 10–11 | Brief only |

"Code generation with Claude Code", the sixth scenario, is covered by how you build all five: a CLAUDE.md, rules, skills, plan mode and example-driven refinement (task 3.5) in your daily work.

## Rules that keep these credible

- Use invented data. Never put real customer records or private documents in a repo.
- Never commit an API key. `.env` is already ignored.
- Publish measured numbers, including bad ones, and say how many cases they come from.
- Commit as you go, so the history shows how you got there.
- You must be able to explain every line. If Claude wrote it and you can't, have `/teach` walk you through it.
