# TeamReady

Claude rollout kit for one company team. Everything one team needs to start using Claude well: a few skills for their real tasks, safe defaults, a one-command install, a 30-minute workshop and proof that it helped.

**Why it's worth building:** Aimed at AI enablement and IT automation roles. It shows you can get people to use AI safely, which is harder to find than someone who can write prompts.

**Exam scenario:** Code generation with Claude Code · **Weeks** 8–11 (instead of SourceTrail) · **14–18 hours** · Claude Code plugins, skills, hooks, Markdown

## Status

This folder holds the brief only. You write the code. Run `/review-project 6-teamready` in Claude Code after each milestone.

## Design

```text
company settings file          private plugin marketplace (git repo)
 deny rules: secrets,           .claude-plugin/marketplace.json
 risky commands                          |
        |                          it-support plugin
        |                 5-8 skills · guard hook · MCP servers
        |                                |
        +----------> employee's Claude Code <----------+
                             |
          workshop + one-page guide + who to ask
                             |
       before / after test --> results --> fix or drop skills
```

## Milestones

1. **Pick one team and find the pain.** Talk to 3 to 5 people who do the job, such as IT support. List their repeated tasks, with minutes per task and what goes wrong. Choose the top five.
2. **Time the "before".** Have each person do two sample tasks their usual way. Record the time, and score quality with a short rubric you write first. Use invented tickets.
3. **Build 5 to 8 skills.** One task each, with clear criteria and two or three real-looking examples. Rewrite any skill that needs explaining.
4. **Set safe defaults.** Put deny rules for secrets and risky commands in a settings file. Add a guard hook to the plugin. Try to break both, and write down what got through.
5. **Package and teach.** Bundle it as a plugin in your own marketplace, and check it with claude plugin validate. Write the one-page guide and run the 30-minute workshop.
6. **Time the "after" and publish.** Repeat the test with new tasks of similar difficulty. Ask who still uses it two weeks later. Publish the results, including what didn't help.

## It's done when

- [ ] A new person can install it and finish a real task in 15 minutes, using only the guide
- [ ] Each skill has a named task, an example and an owner
- [ ] The safety test lists what was tried, what was blocked and what wasn't
- [ ] Skills nobody used are removed or explained
- [ ] No real company data, names or screenshots appear in the public repo

## Measure and publish

- Minutes per task, before and after, and how many people took part
- Quality score, before and after, from the same rubric
- How many people still use it after two weeks
- Risky actions tried and blocked

## Exam tasks you practise

- 2.4 Connecting MCP servers
- 3.1 CLAUDE.md, permissions and hooks
- 3.2 Commands and skills
- 3.5 Improving results in rounds
- 4.1 Explicit criteria
- 4.2 Few-shot examples

## Make it yours

Choose a team you know from the inside. If you've done Microsoft 365, Slack or data-protection work, start with IT support.

## Decision record

Write one page: Which rules are enforced, which are guidance, and why. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Designed and ran a Claude rollout kit for __ (plugin with __ skills, guardrails and training): __ people cut __ from __ to __ minutes, and __ of __ were still using it two weeks later.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
