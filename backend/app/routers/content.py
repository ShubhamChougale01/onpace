from typing import Any

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.core.db import get_db
from app.core.errors import not_found
from app.models import (
    BlogPost,
    Faq,
    Industry,
    Job,
    PolicyPage,
    Service,
    ServiceGroup,
    SiteSetting,
)
from app.schemas.content import (
    FaqOut,
    IndustryOut,
    JobOut,
    JobsOut,
    PolicyOut,
    PostOut,
    PostPage,
    PostSummary,
    ServiceGroupOut,
    ServiceOut,
    ServiceSummary,
)

router = APIRouter()


@router.get("/site")
def site(db: Session = Depends(get_db)) -> dict[str, Any]:
    return {s.key: s.value for s in db.scalars(select(SiteSetting))}


@router.get("/service-groups", response_model=list[ServiceGroupOut])
def service_groups(db: Session = Depends(get_db)) -> list[ServiceGroup]:
    q = select(ServiceGroup).options(joinedload(ServiceGroup.services)).order_by(ServiceGroup.sort)
    return list(db.scalars(q).unique())


@router.get("/services", response_model=list[ServiceSummary])
def services(group: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    q = select(Service).options(joinedload(Service.group)).order_by(Service.sort)
    if group:
        q = q.join(ServiceGroup).where(ServiceGroup.slug == group)
    return [{**_service_link(s), "group": s.group.slug, "summary": s.summary} for s in db.scalars(q).unique()]


def _service_link(s: Service) -> dict[str, Any]:
    return {"slug": s.slug, "path": s.path, "icon": s.icon, "nav_title": s.nav_title}


@router.get("/services/{slug}", response_model=ServiceOut)
def service_detail(slug: str, db: Session = Depends(get_db)) -> dict[str, Any]:
    s = db.scalar(select(Service).options(joinedload(Service.group)).where(Service.slug == slug))
    if not s:
        raise not_found("Service")
    faqs = db.scalars(select(Faq).where(Faq.scope == slug).order_by(Faq.sort)).all()
    return {
        **_service_link(s),
        "group": s.group.slug,
        "hero_title": s.hero_title,
        "hero_sub": s.hero_sub,
        "summary": s.summary,
        "sections": s.sections,
        "meta_title": s.meta_title,
        "meta_desc": s.meta_desc,
        "faqs": faqs,
    }


@router.get("/industries", response_model=list[IndustryOut])
def industries(db: Session = Depends(get_db)) -> list[Industry]:
    return list(db.scalars(select(Industry).order_by(Industry.sort)))


@router.get("/faqs", response_model=list[FaqOut])
def faqs(scope: str | None = None, db: Session = Depends(get_db)) -> list[Faq]:
    q = select(Faq).order_by(Faq.scope, Faq.sort)
    if scope:
        q = q.where(Faq.scope == scope)
    return list(db.scalars(q))


@router.get("/policies/{slug}", response_model=PolicyOut)
def policy(slug: str, db: Session = Depends(get_db)) -> PolicyPage:
    p = db.scalar(select(PolicyPage).where(PolicyPage.slug == slug))
    if not p:
        raise not_found("Policy")
    return p


@router.get("/blog", response_model=PostPage)
def blog(
    category: str | None = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(9, ge=1, le=50),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    base = select(BlogPost).where(BlogPost.status == "published")
    if category:
        base = base.where(BlogPost.category == category)
    total = db.scalar(select(func.count()).select_from(base.subquery())) or 0
    rows = db.scalars(
        base.options(joinedload(BlogPost.author))
        .order_by(BlogPost.published_at.desc(), BlogPost.id.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    cats = db.scalars(
        select(BlogPost.category).where(BlogPost.status == "published").distinct().order_by(BlogPost.category)
    ).all()
    return {
        "items": [PostSummary.model_validate(r) for r in rows],
        "page": page,
        "page_size": page_size,
        "total": total,
        "categories": list(cats),
    }


@router.get("/blog/{slug}", response_model=PostOut)
def blog_post(slug: str, db: Session = Depends(get_db)) -> BlogPost:
    p = db.scalar(
        select(BlogPost)
        .options(joinedload(BlogPost.author))
        .where(BlogPost.slug == slug, BlogPost.status == "published")
    )
    if not p:
        raise not_found("Post")
    return p


@router.get("/jobs", response_model=JobsOut)
def jobs(db: Session = Depends(get_db)) -> dict[str, Any]:
    show = db.get(SiteSetting, "jobs_show_sample")
    rows = (
        []
        if show is not None and show.value is False
        else list(db.scalars(select(Job).where(Job.is_open.is_(True)).order_by(Job.id)))
    )
    return {"items": [JobOut.model_validate(r) for r in rows], "empty_state": not rows}
