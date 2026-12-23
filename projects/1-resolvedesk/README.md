# ResolveDesk

Support agent that can't break refund policy. A customer support agent that resolves returns and billing issues, refuses to skip identity checks and hands hard cases to a person with everything they need.

**Why it's worth building:** Shows you can put hard limits around an AI system that handles money, and prove they hold.

**Exam scenario:** Customer support agent · **Weeks** 3–4 · **14–18 hours** · Python, Anthropic SDK, pytest, then the Claude Agent SDK

## Start here

You need Python 3.10 or newer. No API key is needed for milestone 1.

```bash
cd projects/1-resolvedesk
python3 -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
pytest -q
```

All 31 tests fail at first. That's the assignment. Work through the `TODO` functions in this order:

1. `resolvedesk/errors.py`, `tool_error` (10 minutes)
2. `resolvedesk/policy.py`, `check` (1 hour)
3. `resolvedesk/agent.py`, `run_agent` (2 hours)

Run one group at a time with `pytest -q tests/test_errors.py`. Try each one yourself before asking Claude for code. The loop is the most examined idea in the certification.

When everything passes, talk to it for real:

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
python chat.py
```

Real calls cost money. Set a spending limit in the Claude Console first. The default model, `claude-opus-5-6`, needs 30-day data retention on your account. Change it with the `RESOLVEDESK_MODEL` variable.

Try: "Hi, I'm Priya Nair, priya@example.com, postcode N1 7AA. My mug from order A-1001 arrived broken, can I get my money back?"

The identity check here, email plus postcode, is a teaching stand-in. A real shop needs something stronger.

### Pointer for milestone 5

In the Agent SDK, the policy gate becomes a hook. Tool names there look like `mcp__<server>__<tool>`:

```python
from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

async def refund_gate(input_data, tool_use_id, context):
    problem = check("process_refund", input_data["tool_input"], session)
    if problem is None:
        return {}
    return {"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "deny",
        "permissionDecisionReason": problem["message"],
    }}

options = ClaudeAgentOptions(hooks={"PreToolUse": [
    HookMatcher(matcher="mcp__desk__process_refund", hooks=[refund_gate], on_failure="block"),
]})
```

`on_failure="block"` matters: without it, a gate that crashes lets the refund through.

## Design

```text
customer message
      |
  agent loop  <---- stop_reason: tool_use / end_turn / other
      |
  policy gate ----- verified? under $500? own order?
      |        \
   tools        blocked, with a reason Claude can act on
      |
 get_customer · lookup_order · process_refund · escalate_to_human
      |
 trace.jsonl  --->  eval report
```

## Milestones

1. **Make the tests pass.** Fill in the loop, structured errors and policy gate in the starter. No API key needed: the tests use a scripted stand-in for Claude.
2. **Talk to it for real.** Sign in to the API, run chat.py and save three traces. Fix what surprises you, starting with tool descriptions.
3. **Write 40 test cases.** Cover simple returns, several issues at once, angry customers, requests for a person, duplicate names and refunds over the limit. Label each: resolve, clarify or escalate.
4. **Measure prompt against code.** Run the cases with the identity rule only in the prompt, then with the gate on. Record how often each version breaks policy.
5. **Port to the Agent SDK.** Rebuild the gate as a PreToolUse hook and tidy dates with a PostToolUse hook. Compare the two versions.
6. **Publish the case study.** README with a diagram, results table, a two-minute demo and one decision record.

## It's done when

- [ ] No refund ever runs before verification, across all test cases
- [ ] Every refund over $500 becomes an escalation
- [ ] A business error is never retried
- [ ] A handoff can be understood without reading the chat

## Measure and publish

- Resolution rate on your 40 cases
- Correct escalation decisions, as a percentage
- Policy violations: prompt only and with the gate
- Median cost and time per case

## Exam tasks you practise

- 1.1 The agentic loop
- 1.4 Enforced steps and clean handoffs
- 1.5 Hooks
- 2.1 Tool descriptions
- 2.2 Useful errors
- 2.3 The right tools for each agent
- 5.1 Keep the facts that matter
- 5.2 When to escalate

## Make it yours

Swap the shop for a business you know: a gym, a landlord, a record shop, a clinic's front desk.

## Decision record

Write one page: Why the refund limit lives in code and not in the prompt. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Built a support agent (Python, Claude) that resolved __% of __ test cases, and cut refund-policy violations from __% to __ by moving rules from the prompt into code.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
