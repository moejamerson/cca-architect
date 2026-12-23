"""Talk to ResolveDesk in the terminal. Real API calls, so this costs money."""

import json
import time
from pathlib import Path

import anthropic

from resolvedesk.agent import run_agent
from resolvedesk.tools import Registry


def main():
    client = anthropic.Anthropic()  # uses your sign-in or ANTHROPIC_API_KEY
    registry, messages = Registry(), []
    log = Path("traces") / f"{time.strftime('%Y%m%d-%H%M%S')}.jsonl"
    log.parent.mkdir(exist_ok=True)
    print("Kiln & Co support. Press Enter on an empty line to leave.")
    while said := input("\nYou: ").strip():
        messages.append({"role": "user", "content": said})
        try:
            result = run_agent(client, messages, registry)
        except (anthropic.AuthenticationError, anthropic.PermissionDeniedError):
            raise SystemExit("Not signed in. See 'Start here' in the README.")
        except anthropic.APIConnectionError:
            raise SystemExit("Couldn't reach the API. Check your connection.")
        except anthropic.APIStatusError as e:
            raise SystemExit(f"The API returned {e.status_code}: {e.message}")
        with log.open("a") as f:
            f.write(json.dumps({"user": said, "reply": result.text, "stop": result.stop, "trace": result.trace}) + "\n")
        for step in result.trace:
            print(f"   [{step['tool']}] {json.dumps(step['result'])}")
        print(f"\nAgent: {result.text or '(no reply)'}")
        if result.stop != "end_turn":
            raise SystemExit(f"Stopped early: {result.stop}")


if __name__ == "__main__":
    main()
