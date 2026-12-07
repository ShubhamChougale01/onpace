"""Idempotent seed: loads JSON in this folder into the database. Run: python -m app.seed.seed"""

import json
from datetime import date, datetime
from pathlib import Path
from typing import Any

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.db import SessionLocal
from app.core.security import hash_password, verify_password
from app.models import (
    Author,
    BlogPost,
    Faq,
    Industry,
    Job,
    PolicyPage,
    Service,
    ServiceGroup,
    Shipment,
    ShipmentEvent,
    SiteSetting,
    User,
)

HERE = Path(__file__).parent


def load(name: str) -> Any:
    return json.loads((HERE / name).read_text(encoding="utf-8"))


def upsert(db: Session, model: Any, where: dict[str, Any], values: dict[str, Any]) -> Any:
    obj = db.scalar(select(model).filter_by(**where))
    if obj is None:
        obj = model(**where)
        db.add(obj)
    for k, v in values.items():
        setattr(obj, k, v)
    return obj


def upsert_user(db: Session, email: str, password: str, role: str, name: str) -> User:
    user = upsert(db, User, {"email": email.lower()}, {"role": role, "name": name})
    # bcrypt is slow: only re-hash when the password is new or changed.
    if not user.password_hash or not verify_password(password, user.password_hash):
        user.password_hash = hash_password(password)
    return user


def seed_users_and_shipments(db: Session) -> None:
    """Demo-only credentials and shipments (documented in .env.example)."""
    s = get_settings()
    upsert_user(db, s.admin_email, s.admin_password, "admin", "Admin")
    data = load("shipments.json")
    c = data["customer"]
    customer = upsert_user(db, c["email"], c["password"], "customer", c["name"])
    db.flush()
    for sh in data["shipments"]:
        row = upsert(
            db,
            Shipment,
            {"tracking_no": sh["tracking_no"]},
            {
                "customer_id": customer.id,
                "status": sh["status"],
                "origin": sh["origin"],
                "destination": sh["destination"],
                "eta": date.fromisoformat(sh["eta"]),
            },
        )
        db.flush()
        for e in sh["events"]:
            when = datetime.fromisoformat(e["occurred_at"])
            upsert(
                db,
                ShipmentEvent,
                {"shipment_id": row.id, "status": e["status"], "occurred_at": when},
                {"location": e["location"], "note": e["note"]},
            )


def seed(db: Session) -> None:
    data = load("services.json")
    groups = {}
    for g in data["groups"]:
        groups[g["slug"]] = upsert(db, ServiceGroup, {"slug": g["slug"]}, {"title": g["title"], "sort": g["sort"]})
    db.flush()
    for s in data["services"]:
        upsert(
            db,
            Service,
            {"slug": s["slug"]},
            {
                "group_id": groups[s["group"]].id,
                "path": s["path"],
                "icon": s["icon"],
                "nav_title": s["nav_title"],
                "hero_title": s["hero_title"],
                "hero_sub": s["hero_sub"],
                "summary": s["summary"],
                "sections": s["sections"],
                "meta_title": s["meta_title"],
                "meta_desc": s["meta_desc"],
                "sort": s["sort"],
            },
        )
    for i in load("industries.json"):
        upsert(db, Industry, {"slug": i["slug"]}, {k: i[k] for k in ("title", "icon", "blurb", "bullets", "sort")})
    for f in load("faqs.json"):
        upsert(db, Faq, {"question": f["question"], "scope": f["scope"]}, {"answer": f["answer"], "sort": f["sort"]})
    for k, v in load("site.json").items():
        upsert(db, SiteSetting, {"key": k}, {"value": v})
    for p in load("policies.json"):
        upsert(
            db,
            PolicyPage,
            {"slug": p["slug"]},
            {
                "title": p["title"],
                "body": {k: p[k] for k in ("meta", "intro", "note", "sections")},
            },
        )
    blog = load("blog.json")
    authors = {a["name"]: upsert(db, Author, {"name": a["name"]}, {"bio": a["bio"]}) for a in blog["authors"]}
    db.flush()
    for p in blog["posts"]:
        upsert(
            db,
            BlogPost,
            {"slug": p["slug"]},
            {
                "title": p["title"],
                "excerpt": p["excerpt"],
                "body": p["body"],
                "category": p["category"],
                "author_id": authors[p["author"]].id,
                "published_at": date.fromisoformat(p["published_at"]),
                "cover_alt": p["cover_alt"],
                "status": p["status"],
            },
        )
    for j in load("jobs.json"):
        upsert(
            db,
            Job,
            {"title": j["title"], "location": j["location"]},
            {
                "type": j["type"],
                "description": j["description"],
                "apply_email": j["apply_email"],
                "is_open": j["is_open"],
            },
        )
    seed_users_and_shipments(db)
    db.commit()


if __name__ == "__main__":
    with SessionLocal() as session:
        seed(session)
    print("seed complete")
