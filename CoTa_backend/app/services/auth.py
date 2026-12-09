"""Authentication business logic (register, login, refresh rotation, logout)."""
from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import (
    create_access_token,
    generate_refresh_token,
    hash_password,
    hash_refresh_token,
    verify_password,
)
from app.models.auth import RefreshToken
from app.models.user import User
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse


def _utc_now_naive() -> datetime:
    """Return current UTC time without tzinfo so comparisons match MySQL DATETIME columns."""
    return datetime.now(timezone.utc).replace(tzinfo=None)


def _normalize_email(email: str) -> str:
    return email.strip().lower()


def _issue_token_pair(db: Session, user: User) -> TokenResponse:
    """Create a JWT access token and persist a new hashed refresh token for the user."""
    access_token = create_access_token(user.id)
    raw_refresh_token = generate_refresh_token()

    refresh_record = RefreshToken(
        user_id=user.id,
        token_hash=hash_refresh_token(raw_refresh_token),
        expires_at=_utc_now_naive() + timedelta(days=settings.refresh_token_expire_days),
    )
    db.add(refresh_record)
    db.commit()

    return TokenResponse(
        access_token=access_token,
        refresh_token=raw_refresh_token,
    )


def register_user(db: Session, payload: RegisterRequest) -> TokenResponse:
    """Create a new email/password user (without a starter pet) and return a token pair."""
    normalized_email = _normalize_email(str(payload.email))

    existing = db.scalar(select(User).where(User.email == normalized_email))
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered",
        )

    user = User(
        name=payload.name.strip(),
        email=normalized_email,
        password_hash=hash_password(payload.password),
    )
    db.add(user)
    db.flush()  # Populate user.id before creating the refresh token.

    return _issue_token_pair(db, user)


def authenticate_user(db: Session, payload: LoginRequest) -> TokenResponse:
    """Authenticate an email/password user and return a token pair."""
    normalized_email = _normalize_email(str(payload.email))
    user = db.scalar(select(User).where(User.email == normalized_email))

    # Reject if user does not exist, has no password (e.g. Google-only account), or wrong password.
    if (
        user is None
        or user.password_hash is None
        or not verify_password(payload.password, user.password_hash)
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    return _issue_token_pair(db, user)


def refresh_session(db: Session, raw_refresh_token: str) -> TokenResponse:
    """Validate a refresh token, rotate it (revoke old, issue new), and return a new token pair."""
    token_hash = hash_refresh_token(raw_refresh_token)
    stored = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == token_hash))
    now = _utc_now_naive()

    if stored is None or stored.revoked_at is not None or stored.expires_at <= now:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )

    user = db.get(User, stored.user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists",
        )

    # Rotate: revoke the used refresh token before issuing the replacement.
    stored.revoked_at = now
    return _issue_token_pair(db, user)


def logout_session(db: Session, raw_refresh_token: str) -> None:
    """Revoke a refresh token so it can no longer be used to refresh the session."""
    token_hash = hash_refresh_token(raw_refresh_token)
    stored = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == token_hash))

    if stored is not None and stored.revoked_at is None:
        stored.revoked_at = _utc_now_naive()
        db.commit()
