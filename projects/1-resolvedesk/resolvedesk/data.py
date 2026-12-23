"""Invented shop data. Every person and order here is fictional."""

CUSTOMERS = {
    "C-1": {"name": "Priya Nair", "email": "priya@example.com", "postcode": "N1 7AA"},
    "C-2": {"name": "Maria Santos", "email": "maria.s@example.com", "postcode": "M4 1HQ"},
    "C-3": {"name": "Maria Santos", "email": "msantos@example.org", "postcode": "BS1 5TR"},
    "C-4": {"name": "Tom Okafor", "email": "tom@example.net", "postcode": "LS2 8JT"},
}

ORDERS = {
    "A-1001": {"customer_id": "C-1", "item": "Speckled mug", "total": 28.00, "days_since_delivery": 4},
    "A-1002": {"customer_id": "C-1", "item": "Dinner set for eight", "total": 640.00, "days_since_delivery": 9},
    "A-1003": {"customer_id": "C-1", "item": "Serving platter", "total": 480.00, "days_since_delivery": 12},
    "A-2001": {"customer_id": "C-2", "item": "Tall vase", "total": 95.00, "days_since_delivery": 71},
    "A-3001": {"customer_id": "C-3", "item": "Teapot", "total": 54.00, "days_since_delivery": 2},
    "A-4001": {"customer_id": "C-4", "item": "Bowl, slow courier", "total": 33.00, "days_since_delivery": 6},
}

RETURN_WINDOW_DAYS = 30
FLAKY_ORDERS = {"A-4001"}  # the first lookup in each conversation times out
