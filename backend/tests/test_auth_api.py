import pytest

from app.core.config import get_settings
from app.core.ratelimit import login_limiter
from app.core.security import create_token

API = "/api/v1"
DEMO = {"email": "demo@onpace.example", "password": "demo-pass-123"}


@pytest.fixture(autouse=True)
def _reset_limiter():
    login_limiter.reset()
    yield
    login_limiter.reset()


def token(client, creds=DEMO) -> str:
    r = client.post(f"{API}/auth/login", json=creds)
    assert r.status_code == 200
    return r.json()["access_token"]


def auth(t: str) -> dict[str, str]:
    return {"Authorization": f"Bearer {t}"}


def test_login_success_returns_bearer_token(client):
    r = client.post(f"{API}/auth/login", json=DEMO)
    assert r.status_code == 200
    assert r.json()["token_type"] == "bearer"
    assert r.json()["access_token"]


def test_login_is_case_insensitive_on_email(client):
    assert client.post(f"{API}/auth/login", json={**DEMO, "email": " Demo@Onpace.example "}).status_code == 200


def test_login_failure_is_generic_for_unknown_email_and_wrong_password(client):
    wrong_pw = client.post(f"{API}/auth/login", json={**DEMO, "password": "nope"})
    no_user = client.post(f"{API}/auth/login", json={"email": "ghost@onpace.example", "password": "nope"})
    assert wrong_pw.status_code == no_user.status_code == 401
    assert wrong_pw.json() == no_user.json()
    assert wrong_pw.json()["error"]["message"] == "Invalid email or password"


def test_login_is_rate_limited(client):
    codes = [client.post(f"{API}/auth/login", json={**DEMO, "password": "x"}).status_code for _ in range(12)]
    assert codes == [401] * 10 + [429] * 2


def test_me_returns_profile_without_password_hash(client):
    r = client.get(f"{API}/auth/me", headers=auth(token(client)))
    assert r.status_code == 200
    assert r.json()["email"] == "demo@onpace.example"
    assert r.json()["role"] == "customer"
    assert "password_hash" not in r.json()


def test_me_requires_a_valid_token(client):
    assert client.get(f"{API}/auth/me").status_code == 401
    assert client.get(f"{API}/auth/me", headers=auth("garbage")).status_code == 401


def test_expired_token_is_rejected(client):
    expired = create_token(1, "customer", expires_minutes=-1)
    r = client.get(f"{API}/auth/me", headers=auth(expired))
    assert r.status_code == 401
    assert r.json()["error"]["code"] == "unauthorized"


def test_token_signed_with_another_secret_is_rejected(client, monkeypatch):
    t = token(client)
    monkeypatch.setattr(get_settings(), "jwt_secret", "a-different-secret")
    assert client.get(f"{API}/auth/me", headers=auth(t)).status_code == 401


def test_token_lifetime_is_sixty_minutes_by_default():
    import jwt

    claims = jwt.decode(create_token(1, "customer"), options={"verify_signature": False})
    assert claims["exp"] - claims["iat"] == 60 * 60


def test_my_shipments_for_customer(client):
    r = client.get(f"{API}/me/shipments", headers=auth(token(client)))
    assert r.status_code == 200
    items = r.json()
    assert [s["tracking_no"] for s in items] == ["ONB-100001", "ONB-100002", "ONB-100003"]
    assert {s["status"] for s in items} == {"in_transit", "delivered", "exception"}


def test_my_shipments_requires_auth_and_customer_role(client):
    assert client.get(f"{API}/me/shipments").status_code == 401
    s = get_settings()
    admin = token(client, {"email": s.admin_email, "password": s.admin_password})
    r = client.get(f"{API}/me/shipments", headers=auth(admin))
    assert r.status_code == 403
    assert r.json()["error"]["code"] == "forbidden"


def test_public_tracking_returns_ordered_timeline(client):
    r = client.get(f"{API}/tracking/ONB-100002")
    assert r.status_code == 200
    body = r.json()
    assert body["status"] == "delivered"
    stamps = [e["occurred_at"] for e in body["events"]]
    assert stamps == sorted(stamps) and len(stamps) == 4
    assert "customer_id" not in body


def test_tracking_normalises_input(client):
    assert client.get(f"{API}/tracking/ %20onb-100001").status_code == 200


def test_unknown_tracking_number_is_404_with_standard_shape(client):
    r = client.get(f"{API}/tracking/ONB-999999")
    assert r.status_code == 404
    assert r.json()["error"]["code"] == "not_found"
