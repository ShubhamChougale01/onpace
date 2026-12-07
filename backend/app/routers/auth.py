from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.db import get_db
from app.core.deps import current_user
from app.core.ratelimit import client_ip, login_limiter
from app.core.security import create_token, verify_password
from app.models.auth import User
from app.schemas.auth import LoginIn, TokenOut, UserOut

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=TokenOut)
def login(data: LoginIn, request: Request, db: Session = Depends(get_db)) -> TokenOut:
    if not login_limiter.allow(client_ip(request)):
        raise HTTPException(status_code=429, detail="Too many sign-in attempts. Please wait a minute and try again.")
    user = db.scalar(select(User).where(User.email == data.email.strip().lower()))
    # One generic failure for unknown email and wrong password.
    if not verify_password(data.password, user.password_hash if user else None) or user is None:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return TokenOut(access_token=create_token(user.id, user.role))


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(current_user)) -> User:
    return user
