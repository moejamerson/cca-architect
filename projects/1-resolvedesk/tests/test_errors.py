import pytest

from resolvedesk.errors import CATEGORIES, tool_error


@pytest.mark.parametrize("category", CATEGORIES)
def test_only_transient_errors_are_retryable(category):
    assert tool_error(category, "Why it failed") == {
        "isError": True,
        "errorCategory": category,
        "isRetryable": category == "transient",
        "message": "Why it failed",
    }


def test_unknown_category_is_rejected():
    with pytest.raises(ValueError):
        tool_error("oops", "Something")
