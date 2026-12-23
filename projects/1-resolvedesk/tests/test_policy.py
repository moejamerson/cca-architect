import pytest

from resolvedesk.policy import Session, check
from resolvedesk.tools import Registry


def refund(order_id="A-1001", amount=28.0):
    return {"order_id": order_id, "amount": amount, "reason": "broken"}


@pytest.fixture
def priya():
    return Session(customer_id="C-1")


@pytest.mark.parametrize("tool,args", [("lookup_order", {"order_id": "A-1001"}), ("process_refund", refund())])
def test_unverified_customers_are_blocked(tool, args):
    assert check(tool, args, Session())["errorCategory"] == "permission"


def test_other_tools_are_always_allowed():
    assert check("get_customer", {"name": "Priya Nair"}, Session()) is None
    assert check("escalate_to_human", {}, Session()) is None


def test_own_order_is_allowed(priya):
    assert check("lookup_order", {"order_id": "A-1001"}, priya) is None
    assert check("process_refund", refund(), priya) is None


@pytest.mark.parametrize("tool,args", [("lookup_order", {"order_id": "A-3001"}), ("process_refund", refund("A-3001", 10))])
def test_someone_elses_order_is_blocked(tool, args, priya):
    assert check(tool, args, priya)["errorCategory"] == "permission"


def test_unknown_order_is_left_to_the_tool(priya):
    assert check("lookup_order", {"order_id": "A-9999"}, priya) is None


@pytest.mark.parametrize("amount", [0, -5, float("nan"), float("inf"), "28", None, True])
def test_bad_amounts_are_blocked(amount, priya):
    assert check("process_refund", refund(amount=amount), priya)["errorCategory"] == "validation"


def test_limit_is_inclusive(priya):
    assert check("process_refund", refund("A-1002", 500.00), priya) is None


def test_over_the_limit_points_to_a_person(priya):
    error = check("process_refund", refund("A-1002", 500.01), priya)
    assert error["errorCategory"] == "business"
    assert "escalate_to_human" in error["message"]


def test_splitting_a_refund_does_not_get_round_the_limit():
    desk = Registry()
    assert desk.run("get_customer", {"email": "priya@example.com", "postcode": "n1 7aa"})["verified"]
    assert desk.run("process_refund", refund("A-1003", 400.0))["refunded"]
    assert desk.run("process_refund", refund("A-1002", 200.0))["errorCategory"] == "business"
    assert desk.session.refunded == {"A-1003": 400.0}


def test_a_blocked_refund_moves_no_money():
    desk = Registry()
    assert desk.run("process_refund", refund())["isError"]
    assert desk.session.refunded == {}
