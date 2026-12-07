import csv
import io

import pytest
from sqlalchemy import select

from app.core.config import get_settings
from app.core.ratelimit import form_limiter, login_limiter
from app.models.content import BlogPost, Job

API = "/api/v1"
CUSTOMER = {"email": "demo@onpace.example", "password": "demo-pass-123"}
QUOTE = {"name": "Ada Lovelace", "email": "ada@example.com", "moving_from": "Oakville", "moving_to": "Ottawa"}
FORMS = {
    "quote": QUOTE,
    "contact": {
        "first_name": "A",
        "last_name": "L",
        "email": "a@example.com",
        "phone": "905-555-0100",
        "request": "Hi",
    },
    "feedback": {"first_name": "A", "last_name": "L", "email": "a@example.com", "subject": "S", "message": "M"},
    "freight": {
        "name": "A",
        "email": "a@example.com",
        "phone": "905-555-0100",
        "pickup": "X",
        "dropoff": "Y",
        "weight": "1",
        "service": "ltl",
    },
}


@pytest.fixture(autouse=True)
def _reset_limiters():
    form_limiter.reset()
    login_limiter.reset()
    yield
    form_limiter.reset()
    login_limiter.reset()


def _login(client, creds) -> dict[str, str]:
    t = client.post(f"{API}/auth/login", json=creds).json()["access_token"]
    return {"Authorization": f"Bearer {t}"}


@pytest.fixture
def admin(client):
    s = get_settings()
    return _login(client, {"email": s.admin_email, "password": s.admin_password})


@pytest.fixture
def customer(client):
    return _login(client, CUSTOMER)


def post_form(client, kind="quote", **over) -> int:
    r = client.post(f"{API}/forms/{kind}", json={**FORMS[kind], **over})
    assert r.status_code == 201
    form_limiter.reset()
    return r.json()["id"]


def post_payload(slug="admin-test-post", **over):
    return {
        "slug": slug,
        "title": "Admin test post",
        "excerpt": "An excerpt.",
        "body": "## Hello\n\nBody text.",
        "category": "Logistics",
        "author_id": 1,
        "published_at": "2026-12-01",
        "cover_alt": "Alt",
        "status": "draft",
        **over,
    }


JOB = {
    "title": "Test Role",
    "location": "Oakville, ON",
    "type": "Full-time",
    "description": "Do things.",
    "apply_email": "careers@onpace.example",
    "is_open": True,
}


@pytest.fixture
def cleanup(db):
    """Delete any posts / jobs a test created, so the shared seeded DB stays at 5 published posts and 3 open jobs."""
    yield
    for p in db.scalars(select(BlogPost).where(BlogPost.slug.like("admin-test%"))):
        db.delete(p)
    for j in db.scalars(select(Job).where(Job.title.like("Test Role%"))):
        db.delete(j)
    db.commit()


# ---- permission matrix -----------------------------------------------------------------------------------------------
ROUTES = [
    ("GET", "/admin/summary", None),
    ("GET", "/admin/submissions", None),
    ("GET", "/admin/submissions?type=freight", None),
    ("GET", "/admin/submissions/export", None),
    ("PATCH", "/admin/submissions/quote/1", {"status": "read"}),
    ("GET", "/admin/authors", None),
    ("GET", "/admin/blog", None),
    ("GET", "/admin/blog/1", None),
    ("POST", "/admin/blog", post_payload("admin-test-matrix")),
    ("PUT", "/admin/blog/999999", post_payload("admin-test-matrix")),
    ("DELETE", "/admin/blog/999999", None),
    ("GET", "/admin/jobs", None),
    ("GET", "/admin/jobs/1", None),
    ("POST", "/admin/jobs", JOB),
    ("PUT", "/admin/jobs/999999", JOB),
    ("DELETE", "/admin/jobs/999999", None),
]
IDS = [f"{m} {p}" for m, p, _ in ROUTES]


@pytest.mark.parametrize(("method", "path", "body"), ROUTES, ids=IDS)
def test_anonymous_gets_401(client, method, path, body):
    r = client.request(method, API + path, json=body)
    assert r.status_code == 401
    assert r.json()["error"]["code"] == "unauthorized"


@pytest.mark.parametrize(("method", "path", "body"), ROUTES, ids=IDS)
def test_customer_gets_403(client, customer, method, path, body):
    r = client.request(method, API + path, json=body, headers=customer)
    assert r.status_code == 403
    assert r.json()["error"]["code"] == "forbidden"


@pytest.mark.parametrize(("method", "path", "body"), ROUTES, ids=IDS)
def test_admin_is_let_through(client, admin, cleanup, method, path, body):
    r = client.request(method, API + path, json=body, headers=admin)
    assert r.status_code not in (401, 403), r.text
    assert r.status_code < 500


def test_garbage_and_expired_tokens_are_401(client):
    from app.core.security import create_token

    assert client.get(f"{API}/admin/summary", headers={"Authorization": "Bearer nope"}).status_code == 401
    expired = {"Authorization": f"Bearer {create_token(1, 'admin', expires_minutes=-1)}"}
    assert client.get(f"{API}/admin/summary", headers=expired).status_code == 401


def test_token_claiming_admin_for_a_customer_user_is_still_403(client):
    """The role is read from the database, not trusted from the token."""
    from app.core.security import create_token

    cust = client.get(f"{API}/auth/me", headers=_login(client, CUSTOMER)).json()
    forged = {"Authorization": f"Bearer {create_token(cust['id'], 'admin')}"}
    assert client.get(f"{API}/admin/summary", headers=forged).status_code == 403


# ---- submissions -----------------------------------------------------------------------------------------------------
def test_list_is_newest_first_paginated_and_typed(client, admin):
    ids = [post_form(client, "quote", name=f"Person {i}") for i in range(3)]
    d = client.get(f"{API}/admin/submissions", params={"type": "quote", "page_size": 2}, headers=admin).json()
    assert d["type"] == "quote" and len(d["items"]) == 2 and d["page"] == 1
    assert d["total"] >= 3
    assert d["items"][0]["id"] == ids[-1]
    assert d["items"][0]["name"] == "Person 2" and d["items"][0]["status"] == "new"
    page2 = client.get(
        f"{API}/admin/submissions", params={"type": "quote", "page_size": 2, "page": 2}, headers=admin
    ).json()
    assert {i["id"] for i in page2["items"]}.isdisjoint({i["id"] for i in d["items"]})


@pytest.mark.parametrize("kind", list(FORMS))
def test_each_type_lists_and_status_can_be_changed(client, admin, kind):
    item = post_form(client, kind)
    for status in ("read", "done", "new"):
        r = client.patch(f"{API}/admin/submissions/{kind}/{item}", json={"status": status}, headers=admin)
        assert r.status_code == 200
        assert r.json()["id"] == item and r.json()["status"] == status  # mutation returns the updated record
    listed = client.get(f"{API}/admin/submissions", params={"type": kind}, headers=admin).json()["items"]
    assert next(i for i in listed if i["id"] == item)["status"] == "new"


def test_status_validation_and_unknown_ids(client, admin):
    item = post_form(client)
    bad = client.patch(f"{API}/admin/submissions/quote/{item}", json={"status": "archived"}, headers=admin)
    assert bad.status_code == 422 and "status" in bad.json()["error"]["fields"]
    assert (
        client.patch(f"{API}/admin/submissions/quote/999999", json={"status": "read"}, headers=admin).status_code == 404
    )
    assert (
        client.patch(f"{API}/admin/submissions/bogus/{item}", json={"status": "read"}, headers=admin).status_code == 422
    )
    assert client.get(f"{API}/admin/submissions", params={"type": "bogus"}, headers=admin).status_code == 422
    assert client.get(f"{API}/admin/submissions", params={"page": 0}, headers=admin).status_code == 422


def test_csv_export_has_header_rows_and_neutralises_formulas(client, admin):
    post_form(client, "quote", name='=HYPERLINK("http://evil.test","x")', message="+1 call me")
    r = client.get(f"{API}/admin/submissions/export", params={"type": "quote"}, headers=admin)
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("text/csv")
    assert 'attachment; filename="quote-submissions.csv"' == r.headers["content-disposition"]
    rows = list(csv.reader(io.StringIO(r.text)))
    header = rows[0]
    assert {"id", "name", "email", "moving_from", "moving_to", "status", "created_at"} <= set(header)
    names = [row[header.index("name")] for row in rows[1:]]
    assert '\'=HYPERLINK("http://evil.test","x")' in names
    assert not any(n.startswith("=") for n in names)
    assert "'+1 call me" in [row[header.index("message")] for row in rows[1:]]


def test_summary_counts_new_submissions(client, admin):
    before = client.get(f"{API}/admin/summary", headers=admin).json()
    item = post_form(client, "feedback")
    after = client.get(f"{API}/admin/summary", headers=admin).json()
    assert after["submissions"]["feedback"]["new"] == before["submissions"]["feedback"]["new"] + 1
    client.patch(f"{API}/admin/submissions/feedback/{item}", json={"status": "done"}, headers=admin)
    done = client.get(f"{API}/admin/summary", headers=admin).json()
    assert done["submissions"]["feedback"]["new"] == before["submissions"]["feedback"]["new"]
    assert (
        set(done) == {"submissions", "posts", "jobs"} and done["posts"]["published"] == 5 and done["jobs"]["open"] == 3
    )


# ---- blog ------------------------------------------------------------------------------------------------------------
def test_blog_crud_and_publish_flow(client, admin, cleanup):
    created = client.post(f"{API}/admin/blog", json=post_payload(), headers=admin)
    assert created.status_code == 201
    post = created.json()
    assert post["id"] and post["slug"] == "admin-test-post" and post["status"] == "draft" and post["author_name"]
    # drafts are listed for admins and invisible to the public
    assert "admin-test-post" in [p["slug"] for p in client.get(f"{API}/admin/blog", headers=admin).json()]
    assert client.get(f"{API}/blog/admin-test-post").status_code == 404
    assert client.get(f"{API}/admin/blog/{post['id']}", headers=admin).json()["body"].startswith("## Hello")

    updated = client.put(
        f"{API}/admin/blog/{post['id']}", json=post_payload(title="Edited", status="published"), headers=admin
    )
    assert (
        updated.status_code == 200 and updated.json()["title"] == "Edited" and updated.json()["status"] == "published"
    )
    public = client.get(f"{API}/blog/admin-test-post")
    assert public.status_code == 200 and public.json()["title"] == "Edited"
    assert client.get(f"{API}/blog").json()["total"] == 6

    assert client.delete(f"{API}/admin/blog/{post['id']}", headers=admin).status_code == 204
    assert client.get(f"{API}/blog/admin-test-post").status_code == 404
    assert client.get(f"{API}/admin/blog/{post['id']}", headers=admin).status_code == 404
    assert client.delete(f"{API}/admin/blog/{post['id']}", headers=admin).status_code == 404


def test_blog_slug_must_be_unique_on_create_and_update(client, admin, cleanup):
    a = client.post(f"{API}/admin/blog", json=post_payload("admin-test-a"), headers=admin).json()
    dup = client.post(f"{API}/admin/blog", json=post_payload("admin-test-a"), headers=admin)
    assert dup.status_code == 409
    assert dup.json()["error"]["code"] == "conflict" and "slug" in dup.json()["error"]["fields"]
    b = client.post(f"{API}/admin/blog", json=post_payload("admin-test-b"), headers=admin).json()
    clash = client.put(f"{API}/admin/blog/{b['id']}", json=post_payload("admin-test-a"), headers=admin)
    assert clash.status_code == 409 and "slug" in clash.json()["error"]["fields"]
    same = client.put(
        f"{API}/admin/blog/{a['id']}", json=post_payload("admin-test-a", title="Same slug ok"), headers=admin
    )
    assert same.status_code == 200
    seed_slug = client.get(f"{API}/blog").json()["items"][0]["slug"]
    assert client.post(f"{API}/admin/blog", json=post_payload(seed_slug), headers=admin).status_code == 409


@pytest.mark.parametrize(
    ("over", "field"),
    [
        ({"slug": "Bad Slug"}, "slug"),
        ({"slug": "-bad-"}, "slug"),
        ({"title": "  "}, "title"),
        ({"status": "archived"}, "status"),
        ({"published_at": "not-a-date"}, "published_at"),
        ({"author_id": 99999}, "author_id"),
    ],
)
def test_blog_validation_errors_name_the_field(client, admin, cleanup, over, field):
    r = client.post(f"{API}/admin/blog", json={**post_payload("admin-test-v"), **over}, headers=admin)
    assert r.status_code == 422
    assert field in r.json()["error"]["fields"]


def test_authors_list(client, admin):
    names = [a["name"] for a in client.get(f"{API}/admin/authors", headers=admin).json()]
    assert "Priya Nair" in names and "onpace Team" in names


# ---- jobs ------------------------------------------------------------------------------------------------------------
def test_jobs_crud_and_open_toggle_reaches_public_page(client, admin, cleanup):
    created = client.post(f"{API}/admin/jobs", json=JOB, headers=admin)
    assert created.status_code == 201
    job = created.json()
    assert job["id"] and job["is_open"] is True
    assert len(client.get(f"{API}/jobs").json()["items"]) == 4

    closed = client.put(
        f"{API}/admin/jobs/{job['id']}", json={**JOB, "is_open": False, "title": "Test Role (closed)"}, headers=admin
    )
    assert closed.status_code == 200 and closed.json()["is_open"] is False
    assert len(client.get(f"{API}/jobs").json()["items"]) == 3
    assert "Test Role (closed)" in [j["title"] for j in client.get(f"{API}/admin/jobs", headers=admin).json()]

    assert client.delete(f"{API}/admin/jobs/{job['id']}", headers=admin).status_code == 204
    assert client.get(f"{API}/admin/jobs/{job['id']}", headers=admin).status_code == 404


def test_job_validation(client, admin):
    r = client.post(f"{API}/admin/jobs", json={**JOB, "apply_email": "nope", "title": ""}, headers=admin)
    assert r.status_code == 422
    assert {"apply_email", "title"} <= set(r.json()["error"]["fields"])
