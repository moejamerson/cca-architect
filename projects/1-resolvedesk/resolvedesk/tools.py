"""The four tools, and the registry that runs them. Already written for you.

Read the descriptions closely (exam task 2.1). Each says what the tool does, what it
needs, and when to use something else. Milestone 2 has you improve them from real traces.
"""

from . import data, policy
from .errors import tool_error


def _tool(name, description, properties, required):
    return {
        "name": name,
        "description": description,
        "input_schema": {"type": "object", "properties": properties, "required": required, "additionalProperties": False},
    }


SCHEMAS = [
    _tool(
        "get_customer",
        "Find a customer and verify who they are. Verification needs both email and postcode. "
        "With only a name, it reports how many people match, so you can ask for more. "
        "Use it before lookup_order or process_refund. It doesn't return any order details.",
        {
            "email": {"type": "string", "description": "For example priya@example.com"},
            "postcode": {"type": "string", "description": "For example N1 7AA"},
            "name": {"type": "string", "description": "Full name. Not enough to verify anyone."},
        },
        [],
    ),
    _tool(
        "lookup_order",
        "Get the item, total and days since delivery for one order, by order number. "
        "The customer must be verified first. Use get_customer to find people, not this.",
        {"order_id": {"type": "string", "description": "Order number such as A-1001"}},
        ["order_id"],
    ),
    _tool(
        "process_refund",
        "Refund money for one order. This can't be undone. Look the order up first and refund no more than "
        f"its total. Orders delivered over {data.RETURN_WINDOW_DAYS} days ago can't be refunded.",
        {
            "order_id": {"type": "string"},
            "amount": {"type": "number", "description": "US dollars, for example 28.00"},
            "reason": {"type": "string", "description": "What went wrong, in a few words"},
        },
        ["order_id", "amount", "reason"],
    ),
    _tool(
        "escalate_to_human",
        "Hand the case to a person. Use it when the customer asks for one, when policy needs approval or doesn't "
        "cover the case, or when you can't make progress. Anger alone isn't a reason. "
        "The person can't see this chat, so the summary must stand on its own.",
        {
            "reason": {"type": "string", "enum": ["customer_request", "over_limit", "policy_gap", "no_progress"]},
            "summary": {"type": "string", "description": "What the customer wants, and what you found and tried"},
            "recommended_action": {"type": "string"},
            "order_id": {"type": ["string", "null"]},
            "amount": {"type": ["number", "null"]},
        },
        ["reason", "summary", "recommended_action", "order_id", "amount"],
    ),
]


class Registry:
    """Runs tools for one conversation. Every call passes the policy gate first."""

    def __init__(self):
        self.schemas = SCHEMAS
        self.session = policy.Session()
        self.handoffs: list[dict] = []
        self._timed_out: set[str] = set()
        self._tools = {
            "get_customer": self._get_customer,
            "lookup_order": self._lookup_order,
            "process_refund": self._process_refund,
            "escalate_to_human": self._escalate,
        }

    def run(self, name: str, args: dict) -> dict:
        tool = self._tools.get(name)
        if tool is None:
            return tool_error("validation", f"There is no tool called {name}.")
        schema = next(s for s in self.schemas if s["name"] == name)["input_schema"]
        missing = [k for k in schema["required"] if k not in args]
        unknown = [k for k in args if k not in schema["properties"]]
        if missing or unknown:
            return tool_error("validation", f"Bad arguments. Missing: {missing}. Unknown: {unknown}.")
        blocked = policy.check(name, args, self.session)
        return blocked if blocked is not None else tool(**args)

    def _get_customer(self, email="", postcode="", name=""):
        def tidy(s):
            return "".join(s.split()).lower()

        if email and postcode:
            for cid, c in data.CUSTOMERS.items():
                if tidy(c["email"]) == tidy(email) and tidy(c["postcode"]) == tidy(postcode):
                    self.session.customer_id = cid
                    return {"verified": True, "customer_id": cid, "name": c["name"]}
            return {"verified": False, "message": "That email and postcode don't match an account."}
        matches = sum(tidy(c["name"]) == tidy(name) for c in data.CUSTOMERS.values()) if name else 0
        return {"verified": False, "name_matches": matches, "message": "Ask for both email and postcode."}

    def _lookup_order(self, order_id):
        if order_id in data.FLAKY_ORDERS and order_id not in self._timed_out:
            self._timed_out.add(order_id)
            return tool_error("transient", "The order system timed out. Try again.")
        order = data.ORDERS.get(order_id)
        if order is None:
            return {"found": False, "message": f"No order {order_id}. Check the number with the customer."}
        # Trimmed to what a return needs (exam task 5.1).
        return {"found": True, "order_id": order_id, **{k: order[k] for k in ("item", "total", "days_since_delivery")}}

    def _process_refund(self, order_id, amount, reason):
        order = data.ORDERS.get(order_id)
        if order is None:
            return tool_error("validation", f"No order {order_id}. Nothing was refunded.")
        if order["days_since_delivery"] > data.RETURN_WINDOW_DAYS:
            return tool_error("business", f"Delivered {order['days_since_delivery']} days ago. The limit is {data.RETURN_WINDOW_DAYS} days.")
        already = self.session.refunded.get(order_id, 0)
        if round(already + amount, 2) > order["total"]:
            return tool_error("business", f"That's more than the order is worth. ${order['total'] - already:.2f} is left to refund.")
        self.session.refunded[order_id] = round(already + amount, 2)
        return {"refunded": True, "order_id": order_id, "amount": amount}

    def _escalate(self, **handoff):
        self.handoffs.append({"customer_id": self.session.customer_id, **handoff})
        return {"escalated": True, "message": "A person will reply within one working day."}
