"""A scripted stand-in for Claude, so tests are free, fast and give the same result every time."""

import copy
from types import SimpleNamespace as NS


def say(text):
    return NS(type="text", text=text)


def call(id, name, **args):
    return NS(type="tool_use", id=id, name=name, input=args)


def reply(stop_reason, *content):
    return NS(stop_reason=stop_reason, content=list(content))


class FakeClient:
    """Returns the given replies in order, and records what it was sent each time."""

    def __init__(self, *replies):
        self._replies = list(replies)
        self.requests = []
        self.messages = self

    def create(self, **request):
        self.requests.append({k: copy.deepcopy(v) for k, v in request.items()})
        assert self._replies, "Your loop asked for another reply after Claude had finished."
        return self._replies.pop(0)
