from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.db import Base, get_db
from app.core.ratelimit import limit_forms
from app.models.forms import ContactMessage, Feedback, FreightRequest, QuoteRequest
from app.schemas.forms import ContactIn, Created, FeedbackIn, FormBase, FreightIn, QuoteIn

router = APIRouter(prefix="/forms", tags=["forms"], dependencies=[Depends(limit_forms)])


def _store(db: Session, model: type[Base], data: FormBase) -> Created:
    """Persist a form, or silently drop it (same 201 shape) when the honeypot was filled."""
    if data.is_spam:
        return Created(id=0)
    row = model(**data.model_dump(exclude={"website"}))
    db.add(row)
    db.commit()
    return Created(id=row.id)  # type: ignore[attr-defined]


@router.post("/quote", status_code=201, response_model=Created)
def quote(data: QuoteIn, db: Session = Depends(get_db)) -> Created:
    return _store(db, QuoteRequest, data)


@router.post("/contact", status_code=201, response_model=Created)
def contact(data: ContactIn, db: Session = Depends(get_db)) -> Created:
    return _store(db, ContactMessage, data)


@router.post("/feedback", status_code=201, response_model=Created)
def feedback(data: FeedbackIn, db: Session = Depends(get_db)) -> Created:
    return _store(db, Feedback, data)


@router.post("/freight", status_code=201, response_model=Created)
def freight(data: FreightIn, db: Session = Depends(get_db)) -> Created:
    return _store(db, FreightRequest, data)
