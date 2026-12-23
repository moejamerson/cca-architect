"""Structured tool errors (exam task 2.2).

An agent can only recover if it knows what kind of failure happened.
"""

CATEGORIES = ("transient", "validation", "business", "permission")


def tool_error(category: str, message: str) -> dict:
    """Describe a failed tool call.

    Return a dict with four keys:
      isError        always True
      errorCategory  one of CATEGORIES
      isRetryable    True only when trying the same call again could work
      message        plain words Claude can act on or pass to the customer

    Raise ValueError for an unknown category.
    """
    raise NotImplementedError("TODO 1: see tests/test_errors.py")
