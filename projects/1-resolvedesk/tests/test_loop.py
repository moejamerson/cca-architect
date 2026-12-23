import json

from fake_client import FakeClient, call, reply, say
from resolvedesk.agent import run_agent


class Tools:
    """Records calls. Any tool named 'broken' reports an error."""

    schemas = [{"name": "look"}]

    def __init__(self):
        self.calls = []

    def run(self, name, args):
        self.calls.append((name, args))
        return {"isError": True, "message": "no"} if name == "broken" else {"ok": args}


def start(*replies, **kw):
    client, tools, messages = FakeClient(*replies), Tools(), [{"role": "user", "content": "Hello"}]
    return client, tools, messages, run_agent(client, messages, tools, **kw)


def test_finishes_on_end_turn():
    client, tools, messages, result = start(reply("end_turn", say("Hi there")))
    assert (result.text, result.stop, result.trace) == ("Hi there", "end_turn", [])
    assert [m["role"] for m in messages] == ["user", "assistant"]


def test_text_beside_a_tool_request_does_not_end_the_loop():
    _, tools, _, result = start(
        reply("tool_use", say("Let me check. All done soon!"), call("t1", "look", order="A-1")),
        reply("end_turn", say("It's on its way")),
    )
    assert tools.calls == [("look", {"order": "A-1"})]
    assert result.text == "It's on its way"


def test_history_keeps_the_whole_reply_then_the_result():
    first = reply("tool_use", say("Checking"), call("t1", "look", n=1))
    client, *_ = start(first, reply("end_turn", say("Done")))
    _, assistant, results = client.requests[1]["messages"]
    assert assistant["role"] == "assistant"
    assert [b.type for b in assistant["content"]] == ["text", "tool_use"]
    assert results["role"] == "user"
    block = results["content"][0]
    assert (block["type"], block["tool_use_id"]) == ("tool_result", "t1")
    assert json.loads(block["content"]) == {"ok": {"n": 1}}


def test_several_requests_are_answered_in_one_message():
    client, *_ = start(reply("tool_use", call("a", "look", n=1), call("b", "look", n=2)), reply("end_turn", say("Done")))
    sent = client.requests[1]["messages"]
    assert len(sent) == 3
    assert [b["tool_use_id"] for b in sent[-1]["content"]] == ["a", "b"]


def test_failed_tools_are_flagged_and_the_loop_goes_on():
    client, _, _, result = start(reply("tool_use", call("t1", "broken")), reply("end_turn", say("Sorry")))
    assert client.requests[1]["messages"][-1]["content"][0]["is_error"] is True
    assert result.trace == [{"tool": "broken", "input": {}, "result": {"isError": True, "message": "no"}}]


def test_unexpected_stop_runs_nothing():
    _, tools, _, result = start(reply("max_tokens", say("I was ab"), call("t1", "look")))
    assert result.stop == "max_tokens"
    assert tools.calls == []


def test_max_turns_is_a_safety_net():
    client, _, _, result = start(*[reply("tool_use", call(f"t{i}", "look")) for i in range(5)], max_turns=3)
    assert result.stop == "max_turns"
    assert len(client.requests) == 3


def test_request_carries_system_tools_and_a_token_limit():
    client, *_ = start(reply("end_turn", say("Hi")), system="Be kind")
    request = client.requests[0]
    assert request["system"] == "Be kind"
    assert request["tools"] == Tools.schemas
    assert request["model"] and request["max_tokens"] > 0
