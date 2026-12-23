# RepoScout MCP

MCP server that explains a codebase. An MCP server that answers questions grep can't: what depends on this file, who owns it and which tests cover it.

**Why it's worth building:** MCP servers are easy to show off: anyone with Claude Code can install yours and try it in a minute.

**Exam scenario:** Developer productivity · **Weeks** 5 · **9–12 hours** · Python, MCP SDK, Claude Code

## Status

This folder holds the brief only. You write the code. Run `/review-project 2-reposcout-mcp` in Claude Code after each milestone.

## Design

```text
Claude Code  --- .mcp.json --->  RepoScout (stdio)
                                   |
             resource: repo://catalog   (what exists)
             tool: find_dependents      (what breaks if I change this)
             tool: find_owner           (who to ask)
             tool: find_tests           (what to run)
                                   |
                         your repo + git history
```

## Milestones

1. **One tool, working in Claude Code.** Build find_dependents for Python imports. Add the server to .mcp.json and call it.
2. **Catalogue resource.** Expose a list of modules with one-line summaries, so Claude can see what exists without exploring.
3. **Two more tools.** Add find_owner from git history and find_tests. Return structured errors, and keep an empty result separate from a failure.
4. **Description experiment.** Write 20 questions with the right tool for each. Measure tool choice with vague descriptions, then with good ones.
5. **Team packaging.** Shared .mcp.json with a variable for any secret, plus a /onboard skill that uses the server.
6. **Publish.** Install steps that work on a clean machine, a short demo and one decision record.

## It's done when

- [ ] A stranger can install it from the README in five minutes
- [ ] Each description says when not to use the tool
- [ ] No secret appears anywhere in git history
- [ ] "No results" and "couldn't look" are different responses

## Measure and publish

- Correct tool choice before and after better descriptions
- Tool calls and tokens needed per question, with and without the server

## Exam tasks you practise

- 2.1 Tool descriptions
- 2.2 Useful errors
- 2.4 Connecting MCP servers
- 2.5 Built-in tools
- 3.1 CLAUDE.md, permissions and hooks
- 3.2 Commands and skills
- 5.4 Long sessions in big codebases

## Make it yours

Point it at a public project you use, or at another kind of collection you know well: recipes, music, game mods.

## Decision record

Write one page: Why the catalogue is a resource and not a tool. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Published an MCP server for codebase navigation; rewriting its tool descriptions raised correct tool selection from __% to __% on a __-question test set.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
