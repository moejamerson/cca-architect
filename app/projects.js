// Portfolio projects. The README in each projects/ folder is generated from this file.
// Weeks refer to the 12-week plan at about 8 hours a week.
window.PROJECTS = [
{ id:"P1", dir:"1-resolvedesk", name:"ResolveDesk", sub:"Support agent that can't break refund policy", sc:1, weeks:"3–4", hours:"14–18", stack:"Python, Anthropic SDK, pytest, then the Claude Agent SDK",
  pitch:"A customer support agent that resolves returns and billing issues, refuses to skip identity checks and hands hard cases to a person with everything they need.",
  signal:"Shows you can put hard limits around an AI system that handles money, and prove they hold.",
  tasks:["1.1","1.4","1.5","2.1","2.2","2.3","5.1","5.2"], starter:true,
  arch:`customer message
      |
  agent loop  <---- stop_reason: tool_use / end_turn / other
      |
  policy gate ----- verified? under $500? own order?
      |        \\
   tools        blocked, with a reason Claude can act on
      |
 get_customer · lookup_order · process_refund · escalate_to_human
      |
 trace.jsonl  --->  eval report`,
  ms:[["Make the tests pass","Fill in the loop, structured errors and policy gate in the starter. No API key needed: the tests use a scripted stand-in for Claude."],
      ["Talk to it for real","Sign in to the API, run chat.py and save three traces. Fix what surprises you, starting with tool descriptions."],
      ["Write 40 test cases","Cover simple returns, several issues at once, angry customers, requests for a person, duplicate names and refunds over the limit. Label each: resolve, clarify or escalate."],
      ["Measure prompt against code","Run the cases with the identity rule only in the prompt, then with the gate on. Record how often each version breaks policy."],
      ["Port to the Agent SDK","Rebuild the gate as a PreToolUse hook and tidy dates with a PostToolUse hook. Compare the two versions."],
      ["Publish the case study","README with a diagram, results table, a two-minute demo and one decision record."]],
  accept:["No refund ever runs before verification, across all test cases","Every refund over $500 becomes an escalation","A business error is never retried","A handoff can be understood without reading the chat"],
  measure:["Resolution rate on your 40 cases","Correct escalation decisions, as a percentage","Policy violations: prompt only and with the gate","Median cost and time per case"],
  bullet:"Built a support agent (Python, Claude) that resolved __% of __ test cases, and cut refund-policy violations from __% to __ by moving rules from the prompt into code.",
  own:"Swap the shop for a business you know: a gym, a landlord, a record shop, a clinic's front desk.",
  adr:"Why the refund limit lives in code and not in the prompt" },
{ id:"P2", dir:"2-reposcout-mcp", name:"RepoScout MCP", sub:"MCP server that explains a codebase", sc:4, weeks:"5", hours:"9–12", stack:"Python, MCP SDK, Claude Code",
  pitch:"An MCP server that answers questions grep can't: what depends on this file, who owns it and which tests cover it.",
  signal:"MCP servers are easy to show off: anyone with Claude Code can install yours and try it in a minute.",
  tasks:["2.1","2.2","2.4","2.5","3.1","3.2","5.4"],
  arch:`Claude Code  --- .mcp.json --->  RepoScout (stdio)
                                   |
             resource: repo://catalog   (what exists)
             tool: find_dependents      (what breaks if I change this)
             tool: find_owner           (who to ask)
             tool: find_tests           (what to run)
                                   |
                         your repo + git history`,
  ms:[["One tool, working in Claude Code","Build find_dependents for Python imports. Add the server to .mcp.json and call it."],
      ["Catalogue resource","Expose a list of modules with one-line summaries, so Claude can see what exists without exploring."],
      ["Two more tools","Add find_owner from git history and find_tests. Return structured errors, and keep an empty result separate from a failure."],
      ["Description experiment","Write 20 questions with the right tool for each. Measure tool choice with vague descriptions, then with good ones."],
      ["Team packaging","Shared .mcp.json with a variable for any secret, plus a /onboard skill that uses the server."],
      ["Publish","Install steps that work on a clean machine, a short demo and one decision record."]],
  accept:["A stranger can install it from the README in five minutes","Each description says when not to use the tool","No secret appears anywhere in git history","\"No results\" and \"couldn't look\" are different responses"],
  measure:["Correct tool choice before and after better descriptions","Tool calls and tokens needed per question, with and without the server"],
  bullet:"Published an MCP server for codebase navigation; rewriting its tool descriptions raised correct tool selection from __% to __% on a __-question test set.",
  own:"Point it at a public project you use, or at another kind of collection you know well: recipes, music, game mods.",
  adr:"Why the catalogue is a resource and not a tool" },
{ id:"P3", dir:"3-pr-sentinel", name:"PR Sentinel", sub:"Pull request reviewer developers trust", sc:5, weeks:"6–7", hours:"12–16", stack:"Claude Code, GitHub Actions, JSON Schema, Bash or Python",
  pitch:"A CI job that reviews every pull request with Claude Code, posts only findings worth reading and never repeats itself.",
  signal:"It runs in the open on your own repos, so an interviewer can click through real reviews.",
  tasks:["3.1","3.2","3.3","3.4","3.6","4.1","4.2","4.6"],
  arch:`pull request opened / updated
        |
 GitHub Action (read-only repo token for the review step)
        |
 claude -p  --json-schema  --max-turns  --max-budget-usd
        |
 pass 1: each file      pass 2: how files interact
        \\                 /
     separate reviewer checks each finding
              |
 drop findings already posted --> inline comments`,
  ms:[["Configure the repo","CLAUDE.md, one path-scoped rule, one deny rule and one formatting hook. Note why each belongs where it is."],
      ["Review from the command line","claude -p on a diff with a JSON schema. Check that structured_output is there before using it."],
      ["Put it in GitHub Actions","Cap turns and spend. Post findings as inline comments. Don't expose secrets to pull requests from forks."],
      ["Build a bug set","Make 20 small pull requests: 14 with a planted bug, 6 clean. Record what's caught and what's false."],
      ["Raise precision","Write explicit criteria, add examples, split into passes and add the independent check. Measure after each change."],
      ["Publish","Show the before and after numbers, link to a real review and write one decision record."]],
  accept:["A second run on the same commit adds no duplicate comments","A run can't exceed the budget you set","Clean pull requests get zero comments in most runs","Instructions hidden inside a pull request can't change the review rules"],
  measure:["Planted bugs caught (recall)","Findings that were right (precision), before and after","Cost and time per review"],
  bullet:"Built an automated PR reviewer on Claude Code and GitHub Actions that caught __ of __ planted bugs and raised precision from __% to __% at $__ per review.",
  own:"Specialise it: accessibility, SQL safety, API breaking changes or documentation.",
  adr:"Why a separate instance checks each finding" },
{ id:"P4", dir:"4-ledgerlift", name:"LedgerLift", sub:"Invoice extraction that admits doubt", sc:6, weeks:"8–9", hours:"12–16", stack:"Python, Anthropic SDK, Pydantic, Message Batches API, SQLite",
  pitch:"A pipeline that turns messy invoices into checked records, corrects its own mistakes when it can and sends the rest to a person.",
  signal:"Document processing is one of the most common business uses of AI. Showing measured accuracy sets you apart.",
  tasks:["4.2","4.3","4.4","4.5","5.5","5.6"],
  arch:`documents --> extract (schema, nullable fields)
                 |
              validate (shape, then arithmetic)
              /        |            \\
          passes   fixable       not in the source
            |        |                |
            |   retry with the        |
            |   exact error (max 2)   |
            v        v                v
        auto-accept / spot check    human review queue`,
  ms:[["Schema and 10 documents","Nullable fields, \"other\" plus detail, and source quotes. Use invented invoices, never real private ones."],
      ["Validation","Check that line items add up to the total, dates make sense and currency is known. Label each error fixable or missing."],
      ["Retry loop","Send back the document, the failed output and the exact error. Stop early when the information isn't there."],
      ["Batch run","Process 100 documents through the Batches API. Handle failures by custom_id."],
      ["Human review","Set thresholds by field against 50 labelled documents. Add random spot checks of the ones that passed."],
      ["Publish","Accuracy by document type and field, cost comparison and one decision record."]],
  accept:["A missing value comes back as null, never invented","Mismatched totals never reach the accepted table","A failed batch item can be resubmitted alone","Accuracy is reported by type and field, not only overall"],
  measure:["Field accuracy by document type","Errors fixed by retry, and retries avoided","Cost per document: batch and synchronous","Error rate found by spot checks"],
  bullet:"Built an invoice extraction pipeline with __% field accuracy on __ labelled documents, self-correcting __% of validation errors and halving model cost with batch processing.",
  own:"Use documents from a field you know: CVs, contracts, lab reports, set lists, property listings.",
  adr:"How the auto-accept threshold was chosen" },
{ id:"P5", dir:"5-sourcetrail", name:"SourceTrail", sub:"Research team that shows its sources", sc:3, weeks:"10–11", hours:"14–18", stack:"Python, Claude Agent SDK",
  pitch:"A coordinator and its subagents research a question and write a report in which every claim can be traced to a source, a date and a quote.",
  signal:"Your capstone. It combines orchestration, tools, error handling and reliability, which is what an architect is hired for.",
  tasks:["1.2","1.3","1.6","1.7","2.3","5.1","5.3","5.4","5.6"],
  arch:`question --> coordinator (plan, scope, check gaps)
               |        |          |
            searcher  searcher   document reader     (parallel)
               \\        |          /
             claims.jsonl: claim, quote, source, date
                        |
                   synthesiser --> report + coverage gaps
                        |
             coordinator: enough? if not, targeted search`,
  ms:[["Coordinator and one subagent","Pass everything the subagent needs explicitly. Log what each one receives."],
      ["Claims file","Each finding holds a claim, a quote, a source, and publication and collection dates."],
      ["Parallel research","Split into distinct subtopics and start them in a single turn. Measure the time saved."],
      ["Break it on purpose","Make a source time out. Report what failed, what was tried and what's missing, and carry on."],
      ["Gap checks and recovery","Let the coordinator send targeted follow-ups. Save progress so a stopped run can resume."],
      ["Publish","Three sample reports, a comparison with a single agent and one decision record."]],
  accept:["Every claim in a report resolves to a stored quote","Conflicting figures both appear, each with its source","A failed source shows up as a stated gap","A run stopped halfway can resume without starting over"],
  measure:["Claims supported by their quote, from a hand check of 50","Time and cost: single agent, sequential and parallel","Subtopics covered against your own checklist"],
  bullet:"Designed a multi-agent research system in which __% of claims traced to a verifiable quote; running subagents in parallel cut completion time by __%.",
  own:"Aim it at one subject you care about, and include a report you'd really want to read.",
  adr:"When one agent beats several" },
{ id:"P6", dir:"6-teamready", name:"TeamReady", sub:"Claude rollout kit for one company team", sc:2, weeks:"8–11 (instead of SourceTrail)", hours:"14–18", stack:"Claude Code plugins, skills, hooks, Markdown",
  pitch:"Everything one team needs to start using Claude well: a few skills for their real tasks, safe defaults, a one-command install, a 30-minute workshop and proof that it helped.",
  signal:"Aimed at AI enablement and IT automation roles. It shows you can get people to use AI safely, which is harder to find than someone who can write prompts.",
  tasks:["2.4","3.1","3.2","3.5","4.1","4.2"],
  arch:`company settings file          private plugin marketplace (git repo)
 deny rules: secrets,           .claude-plugin/marketplace.json
 risky commands                          |
        |                          it-support plugin
        |                 5-8 skills · guard hook · MCP servers
        |                                |
        +----------> employee's Claude Code <----------+
                             |
          workshop + one-page guide + who to ask
                             |
       before / after test --> results --> fix or drop skills`,
  ms:[["Pick one team and find the pain","Talk to 3 to 5 people who do the job, such as IT support. List their repeated tasks, with minutes per task and what goes wrong. Choose the top five."],
      ["Time the \"before\"","Have each person do two sample tasks their usual way. Record the time, and score quality with a short rubric you write first. Use invented tickets."],
      ["Build 5 to 8 skills","One task each, with clear criteria and two or three real-looking examples. Rewrite any skill that needs explaining."],
      ["Set safe defaults","Put deny rules for secrets and risky commands in a settings file. Add a guard hook to the plugin. Try to break both, and write down what got through."],
      ["Package and teach","Bundle it as a plugin in your own marketplace, and check it with claude plugin validate. Write the one-page guide and run the 30-minute workshop."],
      ["Time the \"after\" and publish","Repeat the test with new tasks of similar difficulty. Ask who still uses it two weeks later. Publish the results, including what didn't help."]],
  accept:["A new person can install it and finish a real task in 15 minutes, using only the guide","Each skill has a named task, an example and an owner","The safety test lists what was tried, what was blocked and what wasn't","Skills nobody used are removed or explained","No real company data, names or screenshots appear in the public repo"],
  measure:["Minutes per task, before and after, and how many people took part","Quality score, before and after, from the same rubric","How many people still use it after two weeks","Risky actions tried and blocked"],
  bullet:"Designed and ran a Claude rollout kit for __ (plugin with __ skills, guardrails and training): __ people cut __ from __ to __ minutes, and __ of __ were still using it two weeks later.",
  own:"Choose a team you know from the inside. If you've done Microsoft 365, Slack or data-protection work, start with IT support.",
  adr:"Which rules are enforced, which are guidance, and why" }
];

window.WEEKS = [
  ["Basics, part 1","0.1 0.2 0.3 0.4","Install Python, git and Claude Code. Make your first API call."],
  ["Basics, part 2","0.5 0.6 0.7 0.8","Put this repo on your GitHub. Read the ResolveDesk brief."],
  ["Agent loops and rules","1.1 1.4 1.5","ResolveDesk: get the tests to pass and talk to it."],
  ["Coordinators and sessions","1.2 1.3 1.6 1.7","ResolveDesk: test cases, measurements, case study."],
  ["Tools and MCP","2.1 2.2 2.3 2.4 2.5","RepoScout MCP: build and publish."],
  ["Configuring Claude Code","3.1 3.2 3.3","PR Sentinel: configure the repo and review from the command line."],
  ["Claude Code at work","3.4 3.5 3.6","PR Sentinel: CI, bug set, publish."],
  ["Prompts and schemas","4.1 4.2 4.3","LedgerLift: schema, validation, retries. Choosing TeamReady? Interview the team and time the \"before\" now."],
  ["Validation at scale","4.4 4.5 4.6","LedgerLift: batch run, human review, publish."],
  ["Context and escalation","5.1 5.2 5.3","SourceTrail: coordinator, claims file, parallel research. Or TeamReady: skills, safe defaults."],
  ["Reliability","5.4 5.5 5.6","SourceTrail: failures, recovery, publish. Or TeamReady: workshop, results. Polish your GitHub profile."],
  ["Exam week","","First full mock early in the week. Fix weak tasks, then sit it again."]
];
