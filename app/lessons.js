// Study content. Original text written against the CCAR-F blueprint (30 task statements).
// Fields: id, t(itle), idea, why[], ex(ample), code?, trap, q/a (recall card)
window.DOMAINS = [
  { n: 1, name: "Agentic architecture & orchestration", short: "Agents", w: 27 },
  { n: 2, name: "Tool design & MCP integration", short: "Tools & MCP", w: 18 },
  { n: 3, name: "Claude Code configuration & workflows", short: "Claude Code", w: 20 },
  { n: 4, name: "Prompt engineering & structured output", short: "Prompts & output", w: 20 },
  { n: 5, name: "Context management & reliability", short: "Context & reliability", w: 15 }
];

window.FOUNDATIONS = [
  { id: "0.1", t: "What an API call is", idea: "Your program sends a text request to Claude over the internet and gets a text reply back. That is the whole relationship; everything else is built on it.",
    why: ["You send a list of messages, a model name and a limit on reply length (max_tokens).", "You get back content (what Claude said) and metadata (why it stopped, how many tokens it used).", "A token is a chunk of text, roughly three quarters of an English word. You pay per token in and out."],
    code: `import anthropic
client = anthropic.Anthropic()          # finds your sign-in or API key

reply = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    messages=[{"role": "user", "content": "Explain an API in one line."}],
)
print(reply.stop_reason)                # why it stopped
print([b.text for b in reply.content if b.type == "text"][0])`,
    ex: "Do this: run the snippet, then change the question and print reply.usage to see the token counts.", trap: "Treating the reply as one string. It is a list of blocks, and some blocks aren't text.",
    q: "What two things does every Messages API reply give you besides the text?", a: "stop_reason (why Claude stopped) and usage (tokens in and out)." },
  { id: "0.2", t: "The API has no memory", idea: "Each request starts from nothing. A chat feels continuous only because your code sends the whole conversation again every time.",
    why: ["Add Claude's reply to your messages list, add the next user message, send the full list.", "The space all of this must fit in is the context window.", "Longer history costs more and dilutes attention. Domain 5 is about managing that."],
    ex: "Do this: tell Claude your favourite colour, then ask for it in a second call with only the new message. Then send both messages and ask again.", trap: "Assuming a second call remembers the first.",
    q: "Why does a chatbot seem to remember you if the API is stateless?", a: "Your code resends the full message history on every request." },
  { id: "0.3", t: "JSON and schemas", idea: "JSON is a plain text format for structured data. A schema is the rulebook for it: which fields exist, their types, and which are required.",
    why: ["Programs can use {\"total\": 42.5} directly; they can't reliably use \"the total was about forty-two\".", "Tools, structured output and MCP all describe themselves with JSON Schema.", "null is a legitimate value. It means 'not known', which beats an invented answer."],
    code: `{
  "type": "object",
  "properties": {
    "invoice_number": { "type": "string" },
    "due_date":       { "type": ["string", "null"] }
  },
  "required": ["invoice_number", "due_date"],
  "additionalProperties": false
}`,
    ex: "Do this: write a schema for a contact card with a name, an optional phone and a list of tags.", trap: "Thinking a schema checks truth. It checks shape only.",
    q: "What does a JSON schema guarantee, and what doesn't it?", a: "It guarantees shape (fields, types). It doesn't guarantee the values are correct." },
  { id: "0.4", t: "Tools: how Claude acts", idea: "Claude can't run your code. It can ask you to. You describe a function, Claude replies with a request to call it, your code runs it and sends back the result.",
    why: ["You provide a name, a description and an input schema.", "Claude answers with a tool_use block and stop_reason \"tool_use\".", "You run the function and return a tool_result carrying the same id."],
    ex: "Think of a chef calling orders to the kitchen: Claude calls, your code cooks, the plate comes back.", trap: "Believing Claude executed something. If your code didn't run it, nothing happened.",
    q: "Who actually executes a custom tool?", a: "Your code. Claude only requests the call." },
  { id: "0.5", t: "Agent or workflow?", idea: "In a workflow your code decides the steps. In an agent Claude decides the next step based on what it just learned.",
    why: ["Known steps, known order: workflow. Cheaper, easier to test.", "Unknown path, needs investigation: agent.", "Architects choose the simplest one that does the job."],
    ex: "Converting 500 invoices is a workflow. Working out why a customer was billed twice is an agent task.", trap: "Reaching for multi-agent because it sounds advanced.",
    q: "What is the dividing line between a workflow and an agent?", a: "Who picks the next step: your code (workflow) or the model (agent)." },
  { id: "0.6", t: "What MCP is", idea: "Model Context Protocol is a standard plug. Build one MCP server for your system and any MCP client, such as Claude Code or your own agent, can use it.",
    why: ["Tools are actions Claude can take.", "Resources are content Claude can read, such as a catalogue or a schema.", "Without a standard, every app needs its own integration with every system."],
    ex: "One orders server can serve your support agent, your terminal and a colleague's app.", trap: "Confusing a tool (does something) with a resource (shows something).",
    q: "MCP tool or MCP resource: a list of every table in the database?", a: "Resource. It is content to look at, not an action." },
  { id: "0.7", t: "What Claude Code is", idea: "Claude Code is an agent that works in your terminal and project files. You will use it to build your projects, and configuring it is 20% of the exam.",
    why: ["CLAUDE.md holds standing instructions.", "Skills are saved procedures you can call by name.", "Permissions and hooks are enforced rules; CLAUDE.md is guidance."],
    ex: "Do this: open this repo in Claude Code and run /teach 0.7.", trap: "Expecting CLAUDE.md to stop Claude doing something. It informs; it doesn't enforce.",
    q: "Is CLAUDE.md enforced?", a: "No. It is context Claude reads. Permissions and hooks enforce." },
  { id: "0.8", t: "Think like an architect", idea: "The exam rarely asks what a feature does. It shows a system going wrong and asks for the best fix. Find the root cause, then choose the smallest change that reliably fixes it.",
    why: ["Must it always hold? Enforce it in code.", "Is it judgement or style? Improve the prompt.", "Wrong answers usually fix a symptom, add unneeded machinery, or use a real feature in the wrong place."],
    ex: "Agent picks the wrong tool? The descriptions are the first suspect, not the model.", trap: "Choosing the most sophisticated option. Proportionate beats impressive.",
    q: "Two questions to ask of every exam scenario?", a: "What is the root cause? And does this need a guarantee or just guidance?" }
];

window.LESSONS = [
  // ───────── Domain 1
  { id: "1.1", t: "The agentic loop", idea: "Send, check stop_reason, run the tools, send the results back, repeat. The loop ends when Claude says end_turn, not when the text sounds finished.",
    why: ["stop_reason \"tool_use\" means run the requested tools and continue.", "stop_reason \"end_turn\" means Claude is done.", "Append Claude's whole reply first, then every tool result in one user message.", "A maximum number of turns is a safety net, never the main way to stop."],
    code: `while True:
    r = client.messages.create(model=MODEL, max_tokens=16000,
                               tools=tools, messages=messages)
    if r.stop_reason == "end_turn":
        break
    if r.stop_reason != "tool_use":
        raise RuntimeError(f"stopped early: {r.stop_reason}")
    messages.append({"role": "assistant", "content": r.content})
    messages.append({"role": "user", "content": [
        {"type": "tool_result", "tool_use_id": b.id,
         "content": run(b.name, b.input)}
        for b in r.content if b.type == "tool_use"]})`,
    ex: "A reply can contain friendly text and a tool request together. Code that stops at the first text quits halfway through the job.", trap: "Looking for words like \"done\", or treating any assistant text as completion.",
    q: "What decides whether an agent loop continues?", a: "stop_reason: continue on tool_use, finish on end_turn." },
  { id: "1.2", t: "Coordinator and subagents", idea: "One coordinator splits the work, chooses which specialists to call, and combines what they return. Specialists report to the coordinator, not to each other.",
    why: ["This is hub-and-spoke. It keeps logging, errors and information flow in one place.", "The coordinator should call only the specialists a query needs.", "If a final report has a hole, check how the topic was split before blaming the specialists.", "Good coordinators review the synthesis, find gaps and delegate again."],
    ex: "\"Renewable energy\" split into solar, solar panels and solar farms gives three good reports and no wind power. The split was the bug.", trap: "Fixing a downstream agent that did its assigned job correctly.",
    q: "A research report misses whole subtopics but every subagent succeeded. Likely cause?", a: "The coordinator split the topic too narrowly." },
  { id: "1.3", t: "Spawning subagents and passing context", idea: "A subagent starts with a blank conversation. Whatever it needs to know from earlier work must be written into its prompt.",
    why: ["The exam calls the spawning tool Task, and it must be in the coordinator's allowedTools.", "AgentDefinition gives each subagent a description, a prompt and a limited tool list.", "To run subagents in parallel, the coordinator makes several Task calls in one response.", "Pass findings as structured data with source, page and date, so attribution survives.", "Give goals and quality criteria, not rigid steps."],
    code: `AgentDefinition(
    description="Analyses documents. Use for PDFs and long reports.",
    prompt="Return each finding as claim, excerpt, source, page, date.",
    tools=["Read", "Grep"],
)`,
    ex: "A synthesis agent told \"summarise the findings\" with no findings in its prompt has nothing to work from.", trap: "Assuming subagents share memory or can see the coordinator's conversation.",
    q: "How do you get subagents to run in parallel?", a: "Emit multiple Task tool calls in a single coordinator response." },
  { id: "1.4", t: "Enforced steps and clean handoffs", idea: "If step A must happen before step B every time, block B in code until A has succeeded. A prompt only makes the right order likely.",
    why: ["Money, identity, legal and safety rules need a programmatic gate.", "Split a message with several problems into separate items, investigate them in parallel, then answer once.", "The human who takes over can't see the chat. Send customer ID, root cause, amount and recommended action."],
    ex: "process_refund returns an error until get_customer has returned a verified ID in this session.", trap: "Stronger wording, or more examples, for a rule with financial consequences.",
    q: "When is a prompt instruction not enough to enforce step order?", a: "When a violation has real consequences. Prompts always have some failure rate." },
  { id: "1.5", t: "Hooks", idea: "Hooks are your code running at fixed points in the agent's loop. Claude can't skip them.",
    why: ["PreToolUse runs before a call. Use it to block or redirect, such as refunds over a limit.", "PostToolUse runs after a call. Use it to clean up results before Claude reads them.", "Blocking should come with a reason and a next step, so the agent can escalate rather than get stuck."],
    code: `async def refund_limit(data, tool_use_id, context):
    if data["tool_input"].get("amount", 0) > 500:
        return {"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason":
                "Over the $500 limit. Use escalate_to_human."}}
    return {}   # no opinion, carry on

options = ClaudeAgentOptions(hooks={"PreToolUse": [
    HookMatcher(matcher="mcp__support__process_refund",
                hooks=[refund_limit])]})`,
    ex: "Three systems return dates as Unix time, ISO text and a status number. A PostToolUse hook turns them into one format.", trap: "Using PostToolUse to stop an action. By then it has already happened.",
    q: "Which hook blocks an over-limit refund, and which tidies date formats?", a: "PreToolUse blocks. PostToolUse normalises." },
  { id: "1.6", t: "Breaking work down", idea: "Use a fixed chain when you know the steps. Use an adaptive plan when each discovery changes what to do next.",
    why: ["Prompt chaining: predictable, multi-part work such as a standard review.", "Dynamic decomposition: open-ended work such as finding the cause of an outage.", "For big reviews, check each file alone, then make one pass across files for how they connect.", "For vague goals, map the structure first, rank by impact, then plan and adjust."],
    ex: "\"Add tests to this old codebase\": map modules, find the risky ones, start there, and re-plan as dependencies appear.", trap: "Solving uneven attention with a bigger context window. Space isn't the same as focus.",
    q: "How should a 20-file review be structured?", a: "One focused pass per file, then a separate cross-file integration pass." },
  { id: "1.7", t: "Resume, fork or start fresh", idea: "Resume when the old context is still true. Fork to try two directions from the same starting point. Start fresh with a summary when the old results are out of date.",
    why: ["--resume <name> continues a named session.", "fork_session branches from a shared analysis without disturbing the original.", "If files changed since last time, tell the resumed session exactly which ones.", "Old tool results don't update themselves. Claude will trust them unless told otherwise."],
    ex: "After a teammate rewrites half the module you analysed, a new session plus a short summary beats resuming.", trap: "Resuming by default because it feels like it saves work.",
    q: "You analysed a codebase and want to compare two refactoring approaches. Which feature?", a: "fork_session: two branches from one shared analysis." },

  // ───────── Domain 2
  { id: "2.1", t: "Tool descriptions", idea: "Claude chooses tools mostly by reading their descriptions. Two vague descriptions give you a coin toss.",
    why: ["Say what it does, what input it takes, example requests, edge cases and when to use a different tool.", "Rename tools whose names overlap.", "Split a do-everything tool into specific ones with clear inputs and outputs.", "Check the system prompt too. A phrase like \"always check the customer\" can pull Claude to the wrong tool."],
    ex: "\"Gets order details by order number (format #12345). For questions about a person's account, use get_customer.\"", trap: "Building a router or adding many examples before fixing two one-line descriptions.",
    q: "Claude keeps confusing two similar tools. First fix?", a: "Rewrite their descriptions: inputs, examples, edge cases, when to use the other." },
  { id: "2.2", t: "Useful errors", idea: "An error message is an instruction to the agent about what to do next. \"Operation failed\" tells it nothing.",
    why: ["MCP marks a failed call with isError.", "Add a category (transient, validation, business, permission), whether a retry can help, and a plain explanation.", "Transient: retry. Validation: fix the input. Business rule or permission: don't retry, explain or escalate.", "Finding nothing is a success with an empty result, not an error."],
    code: `{ "isError": true,
  "errorCategory": "business",
  "isRetryable": false,
  "message": "Refunds close 30 days after delivery. This order was
              delivered 47 days ago. Offer escalation." }`,
    ex: "A timeout reported as \"no orders found\" makes the agent tell a real customer they never bought anything.", trap: "Returning an empty list when the lookup actually failed.",
    q: "What three fields make a tool error actionable?", a: "Error category, whether it's retryable, and a human-readable message." },
  { id: "2.3", t: "The right tools for each agent", idea: "Give each agent only the tools its job needs. More options mean more wrong choices.",
    why: ["The guide contrasts about 4–5 tools with 18 to make the point.", "An agent given tools outside its role will use them, badly.", "A narrow cross-role tool is fine for a frequent small need, such as verify_fact for a writer agent.", "tool_choice: auto lets Claude decide, any requires some tool, and a named tool requires that one."],
    ex: "Swap fetch_url (anything on the internet) for load_document (only checks and loads approved document links).", trap: "Giving the synthesis agent every search tool to save round trips.",
    q: "tool_choice auto, any and named tool: what does each guarantee?", a: "auto: nothing. any: some tool is called. Named: that specific tool is called." },
  { id: "2.4", t: "Connecting MCP servers", idea: "Team servers go in the project's .mcp.json, which is committed. Personal ones go in ~/.claude.json. Secrets go in environment variables.",
    why: [".mcp.json can expand ${GITHUB_TOKEN}, so the file is safe to share.", "Tools from all connected servers are available together.", "Use an existing community server for common systems such as Jira. Build your own for what's unique to your team.", "Expose catalogues as resources so Claude doesn't spend calls exploring.", "If Claude keeps using Grep instead of your better tool, improve your tool's description."],
    code: `{ "mcpServers": {
    "orders": {
      "command": "python", "args": ["-m", "orders_server"],
      "env": { "ORDERS_TOKEN": "\${ORDERS_TOKEN}" } } } }`,
    ex: "A new teammate clones the repo, sets one environment variable, and has every team server.", trap: "Committing a token, or putting a team server in your home folder.",
    q: "Where does a shared team MCP server go, and where does its token go?", a: "Server in project .mcp.json; token in an environment variable referenced as ${NAME}." },
  { id: "2.5", t: "Built-in tools", idea: "Grep searches inside files. Glob finds files by name. Read opens, Edit changes a unique snippet, Write replaces the whole file, Bash runs commands.",
    why: ["Edit needs text that appears exactly once. If it can't find a unique match, Read the file and Write it back.", "Learn a codebase step by step: Grep for the entry point, Read what it imports, follow the trail.", "To trace a function through wrapper modules, list every exported name first, then search for each."],
    ex: "\"Where is calculateTax called?\" is Grep. \"Which files end in .test.tsx?\" is Glob.", trap: "Reading every file up front and filling the context before you understand anything.",
    q: "Edit fails because the text appears four times. What now?", a: "Read the full file, then Write the corrected version." },

  // ───────── Domain 3
  { id: "3.1", t: "CLAUDE.md, permissions and hooks", idea: "Preference: CLAUDE.md. Prohibition: a deny rule. Must happen every time: a hook.",
    why: ["~/.claude/CLAUDE.md is yours alone. The project's CLAUDE.md is shared through git. A subfolder's CLAUDE.md applies to that folder.", "@path imports other files. .claude/rules/ splits instructions by topic.", "/memory shows which memory files are in play when behaviour is odd.", "Permission rules are checked deny, then ask, then allow. An allow rule can't open a hole in a deny rule."],
    code: `// .claude/settings.json
{ "permissions": { "deny": ["Edit(/migrations/**)", "Read(./.env)"] },
  "hooks": { "PostToolUse": [ {
    "matcher": "Edit|Write",
    "hooks": [ { "type": "command", "command": "npm run format" } ] } ] } }`,
    ex: "\"Prefer small functions\" is CLAUDE.md. \"Never edit migrations\" is a deny rule. \"Format after every edit\" is a hook.", trap: "Writing NEVER in capitals in CLAUDE.md and treating it as a lock.",
    q: "New teammate's Claude ignores team rules that work for you. Likely cause?", a: "The rules are in your user-level ~/.claude/CLAUDE.md, not the project file." },
  { id: "3.2", t: "Commands and skills", idea: "A skill is a saved procedure, loaded when needed. Put it in the project to share it, or in your home folder to keep it personal.",
    why: ["Commands: .claude/commands/. Skills: .claude/skills/<name>/SKILL.md.", "context: fork runs a skill in its own subagent, so noisy output stays out of your conversation.", "argument-hint tells people what to type after the name.", "allowed-tools: the guide says it restricts tools. Current docs say it pre-approves them, and disallowed-tools blocks.", "Always relevant goes in CLAUDE.md. Sometimes relevant becomes a skill."],
    code: `---
name: map-codebase
description: Map modules and their dependencies. Use before a refactor.
context: fork
argument-hint: "[folder]"
allowed-tools: Read, Grep, Glob
---
Map $ARGUMENTS. Return modules, entry points and risks in 20 lines.`,
    ex: "Want your own twist on a team skill? Make a personal one with a different name, so nobody else is affected.", trap: "Loading a rarely used 200-line checklist into CLAUDE.md for every session.",
    q: "What does context: fork do in a skill?", a: "Runs it in an isolated subagent; only the result returns to the main conversation." },
  { id: "3.3", t: "Rules for certain files", idea: "A file in .claude/rules/ with a paths pattern loads only when Claude works with matching files.",
    why: ["Best when one kind of file is scattered around the project, such as tests beside their source.", "Unmatched rules stay out of context, which saves tokens and attention.", "If the convention covers exactly one folder, a CLAUDE.md in that folder is fine."],
    code: `---
paths:
  - "**/*.test.tsx"
---
Use Testing Library queries by role. No snapshot tests.`,
    ex: "Terraform conventions with paths: [\"terraform/**/*\"] never clutter a session about React.", trap: "A copy of CLAUDE.md in 30 folders to cover test files.",
    q: "Test files are spread through 40 folders and need one convention. Mechanism?", a: ".claude/rules/ file with a glob such as **/*.test.tsx." },
  { id: "3.4", t: "Plan mode or just do it", idea: "Plan when the change is large, has several reasonable designs or affects architecture. Go straight in when the fix is small and clear.",
    why: ["Plan mode explores and proposes without changing files.", "If the brief already says it's complex, plan now. Don't wait to hit trouble.", "Use the Explore subagent for noisy searching; it returns a summary.", "Plan the migration, then execute the approved plan directly."],
    ex: "Library upgrade across 45 files: plan. Null check in one function with a clear stack trace: do it.", trap: "Starting immediately and switching to plan mode \"if it gets complicated\".",
    q: "Three signs a task needs plan mode?", a: "Many files, several valid approaches, or architectural decisions." },
  { id: "3.5", t: "Improving results in rounds", idea: "When a description keeps being misread, show 2–3 examples of input and expected output.",
    why: ["Test-first: write the tests, then feed failures back until they pass.", "Interview pattern: in unfamiliar territory, have Claude ask you questions before building.", "Problems that affect each other go in one message. Independent ones can be fixed one at a time."],
    ex: "\"Normalise names\" is vague. \"'SMITH, john' becomes 'John Smith'; '' becomes null\" isn't.", trap: "Rewriting the same paragraph of prose for the fifth time.",
    q: "When should you report several issues in one message?", a: "When the fixes interact. Independent issues can go one by one." },
  { id: "3.6", t: "Claude Code in CI", idea: "Run it with -p so it never waits for a person, ask for JSON that matches a schema, and cap how far it can go.",
    why: ["--output-format json with --json-schema gives findings a script can post as comments.", "--max-turns and --max-budget-usd stop a run that would keep going.", "--append-system-prompt adds to the default prompt. --system-prompt replaces it.", "CLAUDE.md gives project context. REVIEW.md gives instructions for code review only.", "Review in a separate session from the one that wrote the code.", "On re-runs, include earlier findings and ask only for new or unresolved ones."],
    code: `git diff origin/main... | claude -p "Review this diff." \\
  --append-system-prompt "Report bugs and security issues only." \\
  --output-format json --json-schema "$(cat findings.schema.json)" \\
  --max-turns 10 --max-budget-usd 1.00 | jq '.structured_output'`,
    ex: "Pipeline hangs with no output? It's almost certainly missing -p.", trap: "Believing invented flags. --batch and CLAUDE_HEADLESS don't exist.",
    q: "Which flags cap an unattended Claude Code run?", a: "--max-turns and --max-budget-usd (both print mode)." },

  // ───────── Domain 4
  { id: "4.1", t: "Explicit criteria", idea: "Tell Claude exactly what counts and what doesn't. \"Be careful\" and \"only if you're confident\" don't sharpen anything.",
    why: ["Name the categories to report and the ones to skip.", "Define each severity level with a code example.", "One noisy category makes people ignore the good ones. Switch it off while you fix its prompt."],
    ex: "Weak: \"check comments are accurate\". Strong: \"flag a comment only when it contradicts what the code does\".", trap: "Adding \"be conservative\" to cut false positives.",
    q: "Why doesn't \"only report high-confidence findings\" improve precision?", a: "It adds no criteria. The model still has to guess what counts." },
  { id: "4.2", t: "Few-shot examples", idea: "When instructions give inconsistent results, show 2–4 examples of the tricky cases and explain the choice made.",
    why: ["Examples fix format better than descriptions do.", "Include reasoning so Claude learns the judgement, not just the instance.", "Show acceptable code beside real problems to cut false alarms.", "In extraction, show varied layouts so fields aren't left empty."],
    ex: "One example of a measurement written \"about two cups\" teaches more than a paragraph on informal units.", trap: "Fifteen easy examples. Use a few hard ones.",
    q: "What belongs in a good few-shot example besides input and output?", a: "The reasoning for why this choice beat the plausible alternative." },
  { id: "4.3", t: "Structured output with schemas", idea: "Define a tool whose input is the data you want. The schema guarantees the shape. It can't guarantee the values are right.",
    why: ["Make a field nullable if the document may not contain it. Required fields invite invention.", "Use an \"other\" option plus a detail field for open-ended categories, and \"unclear\" for ambiguity.", "tool_choice any: must use a tool, when the document type is unknown. Named tool: must use that one first.", "Put format rules, such as dates as YYYY-MM-DD, in the prompt too.", "Current practice: the newest models reject forced tool_choice. Use strict tools or native structured outputs there."],
    code: `"payment_terms": {
  "type": ["string", "null"],
  "description": "Exactly as printed. null if the invoice has none."
},
"category": { "enum": ["goods", "services", "unclear", "other"] },
"category_detail": { "type": ["string", "null"] }`,
    ex: "Line items that don't add up to the total pass the schema perfectly.", trap: "Making everything required to get \"complete\" data.",
    q: "Claude invents a fax number when none is on the page. Schema fix?", a: "Make the field nullable so it can return null." },
  { id: "4.4", t: "Validate, retry, learn", idea: "Retry with the document, the failed output and the exact error. If the information isn't in the document, no retry will find it.",
    why: ["Format and structure errors: retry works.", "Missing source information: stop and send it to a person.", "Extract both stated_total and calculated_total, then flag a mismatch.", "Record a detected_pattern on each finding, so you can see which patterns people dismiss."],
    ex: "\"line_items sum to 940 but total is 1,040; recheck row 3\" beats \"invalid, try again\".", trap: "Retrying five times for a value printed on a page you never supplied.",
    q: "Three things to send in a validation retry?", a: "The original document, the failed extraction and the specific errors." },
  { id: "4.5", t: "Batch processing", idea: "The Message Batches API costs half as much and can take up to 24 hours. Use it only when nobody is waiting.",
    why: ["Good: overnight reports, weekly audits. Bad: anything blocking, such as a pre-merge check.", "custom_id matches each result to its request.", "Your code can't run a tool in the middle of a batched request.", "Resubmit only the failures, changed as needed, such as splitting an oversized document.", "Test the prompt on a sample first."],
    ex: "Results needed within 30 hours, batches take up to 24: submit at least every 6 hours. The guide uses 4-hour windows to leave a margin.", trap: "\"It usually finishes in an hour\" as a plan for a blocking step.",
    q: "What can't you do inside a single batched request?", a: "Run a tool and return its result mid-request (multi-turn tool calling)." },
  { id: "4.6", t: "Fresh eyes and several passes", idea: "A session that wrote the code still believes its own reasoning. A separate instance without that history reviews better.",
    why: ["An independent instance beats asking the author to double-check, even with more thinking.", "Large change: one pass per file, then an integration pass.", "Confidence beside each finding can help route attention. It doesn't replace criteria."],
    ex: "Same code approved in one file and flagged in another? One pass was asked to hold too much.", trap: "Running three full reviews and keeping only what two agree on. That hides real bugs found once.",
    q: "Why is self-review in the same session weak?", a: "It keeps the reasoning that produced the code, so it's unlikely to question it." },

  // ───────── Domain 5
  { id: "5.1", t: "Keep the facts that matter", idea: "Summaries blur numbers, dates and promises. Keep those in a separate facts block that goes into every prompt unchanged.",
    why: ["Trim tool results to the fields you need before they enter the conversation.", "Models attend best to the start and end of long input. Lead with key findings and use headings.", "A sliding window drops the oldest turns, so pin key facts outside it.", "Tool definitions use context too, even when no tool is called."],
    ex: "\"Customer wants $247.83 back by 3 March\" must not become \"customer wants a refund soon\".", trap: "Fixing lost details with a longer context window.",
    q: "How do you protect amounts and dates from summarisation?", a: "Keep them in a persistent case-facts block outside the summarised history." },
  { id: "5.2", t: "When to escalate", idea: "Escalate when the customer asks for a person, when policy doesn't cover the case, or when you can't make progress. Not because they sound angry.",
    why: ["Explicit request for a human: do it straight away, without investigating first.", "Frustrated but simple problem: acknowledge it, offer the fix, escalate if they ask again.", "Policy silent on this request: escalate; don't improvise.", "Several matching customers: ask for another identifier; don't guess.", "Put these criteria in the system prompt with examples."],
    ex: "Policy covers price matching on your own site. The customer wants a competitor's price. That's a policy gap.", trap: "Routing on sentiment or on Claude's own confidence rating.",
    q: "Three valid escalation triggers?", a: "Direct request for a human, a policy gap or exception, no meaningful progress." },
  { id: "5.3", t: "Passing errors up the chain", idea: "A subagent should try to recover first. If it can't, it reports what failed, what it tried, what it got and what might work instead.",
    why: ["That lets the coordinator retry, reroute or continue with partial results.", "Two opposite mistakes: hiding the failure as an empty success, and stopping everything for one failure.", "The final report should say which areas are well supported and which have gaps."],
    ex: "\"Journal search timed out after 2 tries; 3 of 8 papers retrieved; try the preprint server.\"", trap: "Returning \"search unavailable\". True, and useless.",
    q: "What belongs in a subagent's failure report?", a: "Failure type, what was attempted, partial results, possible alternatives." },
  { id: "5.4", t: "Long sessions in big codebases", idea: "In long sessions Claude drifts to generic answers. Write findings to a file, delegate noisy searches, and compact.",
    why: ["Warning sign: \"typically, such classes…\" instead of the class it found an hour ago.", "A scratchpad file keeps findings across context limits.", "Subagents absorb the verbose searching and return a short answer.", "/compact shrinks a full conversation.", "For crash recovery, each agent saves its state to a known place and the coordinator loads a manifest on resume."],
    ex: "Summarise phase one, then give that summary to the subagents that start phase two.", trap: "Carrying on in a degraded session and re-asking the same question.",
    q: "What symptom shows context degradation?", a: "Inconsistent, generic answers instead of the specifics found earlier." },
  { id: "5.5", t: "Human review that works", idea: "An average can hide a failure. 97% overall may be 99% on invoices and 60% on handwritten receipts.",
    why: ["Check accuracy by document type and by field before reducing review.", "Keep sampling high-confidence results at random, within each type, to catch new kinds of error.", "Field-level confidence is useful once calibrated against labelled examples.", "Send low-confidence and contradictory documents to people first."],
    ex: "Set the review threshold from labelled data: \"at 0.9, this field is right 98% of the time\".", trap: "Automating everything because the headline number looks good.",
    q: "What must you do before trusting field confidence scores?", a: "Calibrate thresholds on a labelled validation set." },
  { id: "5.6", t: "Sources and conflicts", idea: "Every claim keeps its source and date all the way to the final report. When good sources disagree, show both.",
    why: ["Pass claim, excerpt, source and date as structured data through every step.", "Without dates, a change over time looks like a contradiction.", "Separate well-established findings from contested ones.", "Present each kind of content suitably: figures in tables, news in prose, technical findings in lists."],
    ex: "\"Market size: $4.1bn (Agency A, 2023) and $5.6bn (Firm B, 2025, includes services).\"", trap: "Averaging two figures, or quietly picking the newer one.",
    q: "Two credible sources give different figures. What does the report say?", a: "Both, each with its source, date and method. No silent choice." }
];

window.FACTS = [
  ["Which list does Claude Code check first: allow, ask or deny?", "Deny, then ask, then allow. The first match in that order wins."],
  ["--system-prompt or --append-system-prompt: which keeps the default behaviour?", "--append-system-prompt adds to it. --system-prompt replaces it."],
  ["What is REVIEW.md for?", "Repository instructions used for code review only: what to flag, what to skip, severity."],
  ["Message Batches: saving, maximum time, latency promise?", "50% cheaper, up to 24 hours, no latency guarantee."],
  ["Which session feature branches from a shared analysis?", "fork_session."],
  ["Four error categories in tool design?", "Transient, validation, business, permission."],
  ["What does -p do?", "Runs Claude Code non-interactively: it prints the result and exits."],
  ["Where do personal MCP servers go?", "~/.claude.json (user scope)."],
  ["What does a sliding window do to a conversation?", "Drops the oldest turns once it's full. Pin key facts first."],
  ["Glob or Grep: find every file that imports 'stripe'?", "Grep. It searches contents. Glob matches file names."],
  ["Exam domain weights, in order?", "Agents 27, Tools & MCP 18, Claude Code 20, Prompts & output 20, Context & reliability 15."],
  ["Exam format and pass mark?", "60 scenario-based multiple-choice questions, 120 minutes, scaled score of 720 on a 100–1,000 scale."]
];

window.DRIFT = [
  ["Tool that starts subagents", "Task, listed in allowedTools", "Renamed Agent. Task still works as an alias.", "https://code.claude.com/docs/en/agent-sdk/subagents"],
  ["Forcing a tool", "tool_choice \"any\" or a named tool", "The newest models, including Opus 5.5, Opus 5.6, Sonnet 5.5 and Sonnet 5.6, reject forced calls with a 400 error. Use strict tools or structured outputs.", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
  ["allowed-tools in a skill", "Restricts what the skill can use", "Pre-approves tools. disallowed-tools is the one that blocks.", "https://code.claude.com/docs/en/skills"],
  ["Slash commands", "Files in .claude/commands/", "Merged into skills. Old command files still work.", "https://code.claude.com/docs/en/skills"],
  ["What subagents inherit", "Nothing from the coordinator", "Not the conversation, but they do get the project CLAUDE.md and tool definitions. A fork also gets the conversation.", "https://code.claude.com/docs/en/agent-sdk/subagents"],
  ["Structured output", "Tool use with a JSON schema is most reliable", "There's also a native option, output_config.format, and strict: true on tools.", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
  ["Path-scoped rules", "Load when editing matching files", "Also load when Claude reads a matching file.", "https://code.claude.com/docs/en/memory"],
  ["stop_reason values", "tool_use and end_turn", "Production code must also handle max_tokens, pause_turn, refusal and others.", "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"]
];
