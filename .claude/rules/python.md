---
paths:
  - "projects/**/*.py"
---

- Python 3.10+. Type hints on public functions. Standard library first.
- Tests never call the real API. Use a scripted client like `projects/1-resolvedesk/tests/fake_client.py`.
- Check `stop_reason` before you read `content`. Never assume `content[0]` is text.
- Catch specific `anthropic` exceptions, most specific first.
- Tools return structured errors (category, retryable, message). They don't raise into the agent loop.
