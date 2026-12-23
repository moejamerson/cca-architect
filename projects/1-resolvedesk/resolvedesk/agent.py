"""The agent loop (exam task 1.1)."""

import json
import os
from dataclasses import dataclass, field

MODEL = os.environ.get("RESOLVEDESK_MODEL", "claude-opus-5-6")

SYSTEM = """You are the support agent for Kiln & Co, an online pottery shop.

Verify the customer with get_customer before you discuss an order or a refund. You need
their email and postcode. If you have only a name, ask for both.
If a message holds several issues, deal with all of them and send one reply.
If the customer asks for a person, call escalate_to_human straight away. Don't argue or investigate first.
Refunds over $500 in total need a person. Escalate them with a complete summary.
If a tool reports an error, read its category. Retry only when it says the error is retryable.
Be warm and brief. Never promise anything a tool hasn't confirmed."""


@dataclass
class AgentResult:
    text: str                                         # Claude's last words to the customer
    stop: str                                         # why the loop ended
    trace: list[dict] = field(default_factory=list)   # one entry per tool call


def text_of(content) -> str:
    """Join the text blocks of a reply. Some blocks aren't text."""
    return "\n".join(b.text for b in content if b.type == "text").strip()


def run_agent(client, messages: list[dict], registry, system: str = SYSTEM, max_turns: int = 12) -> AgentResult:
    """Run the loop until Claude finishes.

    messages is the conversation so far, ending with a user message. Append to it as
    you go, so the caller can carry on the conversation afterwards.

    Each turn:
      1. Call client.messages.create(model=MODEL, max_tokens=16000, system=system,
         tools=registry.schemas, messages=messages).
      2. Append the assistant's whole content, unchanged, to messages.
         Text, thinking and tool requests all have to stay.
      3. Look at stop_reason:
           "end_turn"  -> finished
           "tool_use"  -> run every requested tool with registry.run(name, input),
                          then send ALL results back in ONE user message
           other       -> stop, run nothing and report that reason
                          (max_tokens, refusal and so on)

    Each result block looks like this:
      {"type": "tool_result", "tool_use_id": ..., "content": json.dumps(result),
       "is_error": bool(result.get("isError"))}

    Add {"tool": name, "input": input, "result": result} to the trace for each call.

    max_turns is a safety net. If it runs out, return stop="max_turns".
    """
    raise NotImplementedError("TODO 3: see tests/test_loop.py")
