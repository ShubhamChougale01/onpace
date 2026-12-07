import pytest
from sqlalchemy import func, select

from app.core.ratelimit import form_limiter
from app.models.forms import ContactMessage, Feedback, FreightRequest, QuoteRequest

QUOTE = {"name": "Ada Lovelace", "email": "Ada@Example.com", "moving_from": "Toronto", "moving_to": "Ottawa"}
CONTACT = {
    "first_name": "Ada", "last_name": "Lovelace", "email": "ada@example.com",
    "phone": "+1 905 555 0100", "request": "Call me about same-day delivery.",
}
FEEDBACK = {
    "first_name": "Ada", "last_name": "Lovelace", "email": "ada@example.com", "subject": "Great", "message": "Thanks",
}
FREIGHT = {
    "name": "Ada", "email": "ada@example.com", "phone": "905-555-0100", "pickup": "Oakville",
    "dropoff": "Montreal", "weight": "1200 lb", "service": "ltl",
}
CASES = [
    ("quote", QUOTE, QuoteRequest),
    ("contact", CONTACT, ContactMessage),
    ("feedback", FEEDBACK, Feedback),
    ("freight", FREIGHT, FreightRequest),
]


@pytest.fixture(autouse=True)
def _reset_limiter():
    form_limiter.reset()
    yield
    form_limiter.reset()


def count(db, model) -> int:
    return db.scalar(select(func.count()).select_from(model)) or 0


@pytest.mark.parametrize(("kind", "payload", "model"), CASES)
def test_valid_submission_is_stored(client, db, kind, payload, model):
    before = count(db, model)
    r = client.post(f"/api/v1/forms/{kind}", json=payload)
    assert r.status_code == 201
    assert r.json()["id"] > 0
    assert count(db, model) == before + 1


def test_quote_normalises_and_keeps_tracking_fields(client, db):
    r = client.post("/api/v1/forms/quote", json={**QUOTE, "name": "  Ada  ", "source_page": "/", "referrer": "https://x.test"})
    row = db.get(QuoteRequest, r.json()["id"])
    assert (row.name, row.email, row.status, row.source_page, row.referrer) == ("Ada", "ada@example.com", "new", "/", "https://x.test")
    assert row.created_at is not None


REQUIRED = {  # spec.md validation table
    "quote": {"name", "moving_from", "email", "moving_to"},
    "contact": {"first_name", "last_name", "email", "phone", "request"},
    "feedback": {"first_name", "last_name", "email", "subject", "message"},
    "freight": {"name", "email", "phone", "pickup", "dropoff", "weight", "service"},
}


@pytest.mark.parametrize(("kind", "payload", "model"), CASES)
def test_missing_required_fields_return_422_with_fields(client, db, kind, payload, model):
    before = count(db, model)
    r = client.post(f"/api/v1/forms/{kind}", json={})
    assert r.status_code == 422
    err = r.json()["error"]
    assert err["code"] == "validation_error"
    assert set(err["fields"]) == REQUIRED[kind]
    assert count(db, model) == before


@pytest.mark.parametrize(
    ("kind", "payload", "field"),
    [
        ("quote", {**QUOTE, "email": "nope"}, "email"),
        ("quote", {**QUOTE, "name": "   "}, "name"),
        ("quote", {**QUOTE, "moving_to": "x" * 201}, "moving_to"),
        ("contact", {**CONTACT, "phone": "abc"}, "phone"),
        ("feedback", {**FEEDBACK, "subject": ""}, "subject"),
        ("freight", {**FREIGHT, "service": "teleport"}, "service"),
    ],
)
def test_invalid_values_rejected(client, kind, payload, field):
    r = client.post(f"/api/v1/forms/{kind}", json=payload)
    assert r.status_code == 422
    assert field in r.json()["error"]["fields"]


@pytest.mark.parametrize(("kind", "payload", "model"), CASES)
def test_honeypot_returns_201_without_storing(client, db, kind, payload, model):
    before = count(db, model)
    r = client.post(f"/api/v1/forms/{kind}", json={**payload, "website": "http://spam.test"})
    assert r.status_code == 201
    assert r.json() == {"id": 0}
    assert count(db, model) == before


def test_rate_limit_five_per_minute_per_ip(client):
    codes = [client.post("/api/v1/forms/feedback", json=FEEDBACK).status_code for _ in range(7)]
    assert codes == [201] * 5 + [429] * 2
    err = client.post("/api/v1/forms/feedback", json=FEEDBACK).json()["error"]
    assert err["code"] == "rate_limited"


def test_rate_limit_is_shared_across_forms_and_counts_spam(client):
    for kind, payload, _ in CASES:
        assert client.post(f"/api/v1/forms/{kind}", json={**payload, "website": "bot"}).status_code == 201
    assert client.post("/api/v1/forms/quote", json=QUOTE).status_code == 201
    assert client.post("/api/v1/forms/quote", json=QUOTE).status_code == 429
