import json
from pathlib import Path

import pytest

API = "/api/v1"
PRIMARY = {"same-day", "next-day", "rush", "dedicated"}


def test_site(client):
    r = client.get(f"{API}/site")
    assert r.status_code == 200
    d = r.json()
    assert d["contact"]["phone"] == "+1-905-555-0142"
    assert d["contact"]["email"].endswith("@onpace.example")
    assert d["stats"]["illustrative"] is True and d["timeline"]["illustrative"] is True
    assert len(d["nav"]["primary"]) == 4 and len(d["nav"]["need"]) == 7 and len(d["nav"]["industry"]) == 8
    assert {"awards", "timeline", "home", "about", "careers", "trusted_by"} <= d.keys()


def test_service_groups(client):
    r = client.get(f"{API}/service-groups")
    assert r.status_code == 200
    by = {g["slug"]: g for g in r.json()}
    assert len(by["primary"]["services"]) == 4 and len(by["need"]["services"]) == 7
    assert len(by["landing"]["services"]) == 2


def test_services_list_and_filter(client):
    assert len(client.get(f"{API}/services").json()) == 13
    need = client.get(f"{API}/services", params={"group": "need"}).json()
    assert len(need) == 7 and all(s["group"] == "need" for s in need)


def test_service_detail_sections(client):
    r = client.get(f"{API}/services/same-day")
    assert r.status_code == 200
    d = r.json()
    assert d["group"] == "primary"
    assert {"types", "explainer", "features", "why_stats", "steps", "industries", "benefits", "coverage"} <= d[
        "sections"
    ].keys()
    assert d["meta_desc"] and d["hero_title"]


@pytest.mark.parametrize("slug", sorted(PRIMARY))
def test_all_primary_services_exist(client, slug):
    assert client.get(f"{API}/services/{slug}").status_code == 200


def test_unknown_service_404_shape(client):
    r = client.get(f"{API}/services/nope")
    assert r.status_code == 404
    assert r.json() == {"error": {"code": "not_found", "message": "Service not found", "fields": {}}}


def test_industries(client):
    d = client.get(f"{API}/industries").json()
    assert len(d) == 8 and d[0]["slug"] == "ltl-ftl" and d[0]["bullets"]


def test_faqs_scopes(client):
    allf = client.get(f"{API}/faqs").json()
    glob = client.get(f"{API}/faqs", params={"scope": "global"}).json()
    assert len(glob) >= 11 and len(allf) > len(glob)
    assert all(f["scope"] == "global" for f in glob)
    assert client.get(f"{API}/faqs", params={"scope": "no-such"}).json() == []


def test_policies_exist(client):
    # actual slugs come from the seed
    slugs = {p["slug"] for p in json.loads((Path(__file__).parents[1] / "app/seed/policies.json").read_text())}
    assert {"data-security", "aoda", "corporate-responsibility"} <= slugs
    for slug in slugs:
        r = client.get(f"{API}/policies/{slug}")
        assert r.status_code == 200 and r.json()["body"]["sections"]
    assert len(client.get(f"{API}/policies/data-security").json()["body"]["sections"]) == 15


def test_policy_404(client):
    r = client.get(f"{API}/policies/missing")
    assert r.status_code == 404 and r.json()["error"]["code"] == "not_found"


def test_blog_only_published(client):
    d = client.get(f"{API}/blog").json()
    assert d["total"] == 5 and len(d["items"]) == 5
    assert "peak-season-prep-draft" not in {p["slug"] for p in d["items"]}
    assert "body" not in d["items"][0] and d["items"][0]["author"]["name"]
    dates = [p["published_at"] for p in d["items"]]
    assert dates == sorted(dates, reverse=True)


def test_blog_pagination_and_category(client):
    d = client.get(f"{API}/blog", params={"page_size": 2, "page": 3}).json()
    assert len(d["items"]) == 1 and d["total"] == 5
    assert client.get(f"{API}/blog", params={"category": "Nope"}).json()["total"] == 0
    assert client.get(f"{API}/blog", params={"page": 0}).status_code == 422


def test_blog_detail_and_draft_hidden(client):
    slug = client.get(f"{API}/blog").json()["items"][0]["slug"]
    r = client.get(f"{API}/blog/{slug}")
    assert r.status_code == 200 and r.json()["body"]
    r = client.get(f"{API}/blog/peak-season-prep-draft")
    assert r.status_code == 404 and r.json()["error"]["code"] == "not_found"


def test_validation_error_shape(client):
    r = client.get(f"{API}/blog", params={"page": "abc"})
    assert r.status_code == 422
    e = r.json()["error"]
    assert e["code"] == "validation_error" and "page" in e["fields"]


def test_jobs_and_empty_toggle(client, db):
    d = client.get(f"{API}/jobs").json()
    assert len(d["items"]) == 3 and d["empty_state"] is False
    from app.models import SiteSetting

    row = db.get(SiteSetting, "jobs_show_sample")
    row.value = False
    db.commit()
    try:
        d = client.get(f"{API}/jobs").json()
        assert d["items"] == [] and d["empty_state"] is True
    finally:
        row.value = True
        db.commit()


def test_seed_is_idempotent(db):
    from sqlalchemy import func, select

    from app.models import Faq, Service
    from app.seed.seed import seed

    before = (db.scalar(select(func.count(Service.id))), db.scalar(select(func.count(Faq.id))))
    seed(db)
    after = (db.scalar(select(func.count(Service.id))), db.scalar(select(func.count(Faq.id))))
    assert before == after


def test_migration_matches_models(tmp_path, monkeypatch):
    from alembic import command
    from alembic.config import Config
    from sqlalchemy import create_engine, inspect

    from app.core.config import get_settings
    from app.core.db import Base

    url = f"sqlite:///{tmp_path}/m.db"
    monkeypatch.setenv("DATABASE_URL", url)
    get_settings.cache_clear()
    try:
        cfg = Config(str(Path(__file__).parents[1] / "alembic.ini"))
        cfg.set_main_option("script_location", str(Path(__file__).parents[1] / "migrations"))
        command.upgrade(cfg, "head")
        tables = set(inspect(create_engine(url)).get_table_names()) - {"alembic_version"}
        assert tables == set(Base.metadata.tables)
    finally:
        get_settings.cache_clear()
