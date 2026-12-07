from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.db import get_db
from app.core.deps import require_role
from app.core.errors import not_found
from app.models.auth import Shipment, User
from app.schemas.auth import ShipmentOut

router = APIRouter(tags=["tracking"])


@router.get("/tracking/{tracking_no}", response_model=ShipmentOut)
def track(tracking_no: str, db: Session = Depends(get_db)) -> Shipment:
    number = tracking_no.strip().upper()
    s = db.scalar(select(Shipment).where(Shipment.tracking_no == number).options(selectinload(Shipment.events)))
    if s is None:
        raise not_found("Shipment")
    return s


@router.get("/me/shipments", response_model=list[ShipmentOut])
def my_shipments(user: User = Depends(require_role("customer")), db: Session = Depends(get_db)) -> list[Shipment]:
    q = select(Shipment).where(Shipment.customer_id == user.id).options(selectinload(Shipment.events))
    return list(db.scalars(q.order_by(Shipment.id)))
