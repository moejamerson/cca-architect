"""The policy gate (exam tasks 1.4 and 1.5).

These rules involve money, so they live in code. The system prompt also mentions
them, but only so that Claude explains them well. This file is what enforces them.
"""

import math
from dataclasses import dataclass, field

from . import data
from .errors import tool_error

REFUND_LIMIT = 500.00


@dataclass
class Session:
    """What we know about this conversation. Tools update it; Claude can't."""

    customer_id: str | None = None                          # set once identity is verified
    refunded: dict[str, float] = field(default_factory=dict)  # order_id -> total so far


def check(tool: str, args: dict, session: Session) -> dict | None:
    """Decide whether a tool call may run.

    Return None to allow it, or a tool_error(...) to block it.

    Only lookup_order and process_refund are guarded. Rules, in order:
      1. Customer not verified                         -> permission
      2. Order exists but belongs to someone else      -> permission
         (an unknown order is allowed through: the tool reports it)
    And for process_refund only:
      3. Amount isn't a positive, finite number        -> validation
      4. This refund, plus everything already refunded
         in the session, is over REFUND_LIMIT          -> business,
         and the message must mention escalate_to_human

    Rule 4 counts the session total on purpose. What would a clever customer,
    or a helpful model, do if it only looked at one refund at a time?

    Useful: data.ORDERS, math.isfinite, session.refunded
    """
    raise NotImplementedError("TODO 2: see tests/test_policy.py")
