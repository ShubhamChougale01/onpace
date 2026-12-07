import csv
import io
from datetime import datetime
from typing import Any

from fastapi import APIRouter, Depends, Query, Response
from fastapi.responses import PlainTextResponse
from sqlalchemy import func, inspect, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, joinedload

from app.core.db import Base, get_db
from app.core.deps import require_role
from app.core.errors import FieldError, not_found
from app.models.content import Author, BlogPost, Job
from app.models.forms import ContactMessage, Feedback, FreightRequest, QuoteRequest
from app.schemas.admin import AuthorOut, JobIn, JobOut, PostIn, PostOut, StatusIn, SubmissionType

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(require_role("admin"))])

MODELS: dict[str, type[Base]] = {
    "quote": QuoteRequest,
    "contact": ContactMessage,
    "feedback": Feedback,
    "freight": FreightRequest,
}


def _row(obj: Base) -> dict[str, Any]:
    out: dict[str, Any] = {}
    for c in inspect(obj).mapper.column_attrs:
        v = getattr(obj, c.key)
        out[c.key] = v.isoformat() if isinstance(v, datetime) else v
    return out


# ---- dashboard -------------------------------------------------------------------------------------------------------
@router.get("/summary")
def summary(db: Session = Depends(get_db)) -> dict[str, Any]:
    def count(model: type[Base], *where: Any) -> int:
        return db.scalar(select(func.count()).select_from(model).where(*where)) or 0

    return {
        "submissions": {
            t: {"total": count(m), "new": count(m, m.status == "new")}  # type: ignore[attr-defined]
            for t, m in MODELS.items()
        },
        "posts": {
            "published": count(BlogPost, BlogPost.status == "published"),
            "draft": count(BlogPost, BlogPost.status == "draft"),
        },
        "jobs": {"open": count(Job, Job.is_open.is_(True)), "closed": count(Job, Job.is_open.is_(False))},
    }


# ---- submissions -----------------------------------------------------------------------------------------------------
@router.get("/submissions")
def list_submissions(
    type: SubmissionType = "quote",
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    m = MODELS[type]
    total = db.scalar(select(func.count()).select_from(m)) or 0
    rows = db.scalars(
        select(m).order_by(m.created_at.desc(), m.id.desc()).offset((page - 1) * page_size).limit(page_size)  # type: ignore[attr-defined]
    )
    return {"type": type, "items": [_row(r) for r in rows], "page": page, "page_size": page_size, "total": total}


def _csv_cell(v: Any) -> Any:
    """Neutralise spreadsheet formula injection: cells starting with = + - @ are prefixed with a quote."""
    if isinstance(v, str) and v[:1] in ("=", "+", "-", "@", "\t", "\r"):
        return "'" + v
    return v


@router.get("/submissions/export")
def export_submissions(type: SubmissionType = "quote", db: Session = Depends(get_db)) -> Response:
    m = MODELS[type]
    cols = [c.key for c in inspect(m).mapper.column_attrs]
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(cols)
    for r in db.scalars(select(m).order_by(m.created_at.desc(), m.id.desc())):  # type: ignore[attr-defined]
        d = _row(r)
        w.writerow([_csv_cell(d[c]) for c in cols])
    return PlainTextResponse(
        buf.getvalue(),
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{type}-submissions.csv"'},
    )


@router.patch("/submissions/{type}/{item_id}")
def set_submission_status(
    type: SubmissionType, item_id: int, data: StatusIn, db: Session = Depends(get_db)
) -> dict[str, Any]:
    obj = db.get(MODELS[type], item_id)
    if obj is None:
        raise not_found("Submission")
    obj.status = data.status  # type: ignore[attr-defined]
    db.commit()
    return _row(obj)


# ---- blog ------------------------------------------------------------------------------------------------------------
def _post_out(p: BlogPost) -> PostOut:
    return PostOut(**{k: getattr(p, k) for k in PostOut.model_fields if k != "author_name"}, author_name=p.author.name)


def _check_author(db: Session, author_id: int) -> None:
    if db.get(Author, author_id) is None:
        raise FieldError(422, "Invalid request", {"author_id": "Choose an author from the list"})


def _slug_taken(db: Session, slug: str, except_id: int | None = None) -> bool:
    q = select(BlogPost.id).where(BlogPost.slug == slug)
    if except_id is not None:
        q = q.where(BlogPost.id != except_id)
    return db.scalar(q) is not None


@router.get("/authors", response_model=list[AuthorOut])
def authors(db: Session = Depends(get_db)) -> list[Author]:
    return list(db.scalars(select(Author).order_by(Author.name)))


@router.get("/blog", response_model=list[PostOut])
def list_posts(db: Session = Depends(get_db)) -> list[PostOut]:
    q = select(BlogPost).options(joinedload(BlogPost.author)).order_by(BlogPost.published_at.desc(), BlogPost.id.desc())
    return [_post_out(p) for p in db.scalars(q).unique()]


@router.get("/blog/{post_id}", response_model=PostOut)
def get_post(post_id: int, db: Session = Depends(get_db)) -> PostOut:
    p = db.get(BlogPost, post_id)
    if p is None:
        raise not_found("Post")
    return _post_out(p)


@router.post("/blog", response_model=PostOut, status_code=201)
def create_post(data: PostIn, db: Session = Depends(get_db)) -> PostOut:
    _check_author(db, data.author_id)
    if _slug_taken(db, data.slug):
        raise FieldError(409, "That slug is already used", {"slug": "That slug is already used by another post"})
    p = BlogPost(**data.model_dump())
    db.add(p)
    try:
        db.commit()
    except IntegrityError:  # lost a race on the unique slug
        db.rollback()
        raise FieldError(
            409, "That slug is already used", {"slug": "That slug is already used by another post"}
        ) from None
    return _post_out(p)


@router.put("/blog/{post_id}", response_model=PostOut)
def update_post(post_id: int, data: PostIn, db: Session = Depends(get_db)) -> PostOut:
    p = db.get(BlogPost, post_id)
    if p is None:
        raise not_found("Post")
    _check_author(db, data.author_id)
    if _slug_taken(db, data.slug, except_id=post_id):
        raise FieldError(409, "That slug is already used", {"slug": "That slug is already used by another post"})
    for k, v in data.model_dump().items():
        setattr(p, k, v)
    db.commit()
    db.refresh(p)
    return _post_out(p)


@router.delete("/blog/{post_id}", status_code=204)
def delete_post(post_id: int, db: Session = Depends(get_db)) -> Response:
    p = db.get(BlogPost, post_id)
    if p is None:
        raise not_found("Post")
    db.delete(p)
    db.commit()
    return Response(status_code=204)


# ---- jobs ------------------------------------------------------------------------------------------------------------
@router.get("/jobs", response_model=list[JobOut])
def list_jobs(db: Session = Depends(get_db)) -> list[Job]:
    return list(db.scalars(select(Job).order_by(Job.id.desc())))


@router.get("/jobs/{job_id}", response_model=JobOut)
def get_job(job_id: int, db: Session = Depends(get_db)) -> Job:
    j = db.get(Job, job_id)
    if j is None:
        raise not_found("Job")
    return j


@router.post("/jobs", response_model=JobOut, status_code=201)
def create_job(data: JobIn, db: Session = Depends(get_db)) -> Job:
    j = Job(**data.model_dump())
    db.add(j)
    db.commit()
    return j


@router.put("/jobs/{job_id}", response_model=JobOut)
def update_job(job_id: int, data: JobIn, db: Session = Depends(get_db)) -> Job:
    j = db.get(Job, job_id)
    if j is None:
        raise not_found("Job")
    for k, v in data.model_dump().items():
        setattr(j, k, v)
    db.commit()
    return j


@router.delete("/jobs/{job_id}", status_code=204)
def delete_job(job_id: int, db: Session = Depends(get_db)) -> Response:
    j = db.get(Job, job_id)
    if j is None:
        raise not_found("Job")
    db.delete(j)
    db.commit()
    return Response(status_code=204)
