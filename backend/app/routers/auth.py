from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth_core import (
    create_access_token,
    get_current_user,
    hash_biometric_template,
    hash_password,
    verify_password,
)
from app.config import settings
from app.database import get_db
from app.models import User, UserRole
from app.schemas import (
    BiometricEnrollRequest,
    BiometricStatus,
    RoleEnum,
    Token,
    UserLogin,
    UserPublic,
    UserRegister,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserPublic)
def register(body: UserRegister, db: Session = Depends(get_db)):
    if not settings.allow_open_registration:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Open registration is disabled")
    if db.query(User).filter(User.email == body.email).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")
    user = User(
        email=body.email,
        full_name=body.full_name,
        hashed_password=hash_password(body.password),
        role=UserRole(body.role.value),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return _to_public(user)


@router.post("/login", response_model=Token)
def login(body: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == body.email).first()
    if user is None or not verify_password(body.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    role = user.role if user.role is not None else UserRole.MEMBER
    token = create_access_token(user.email, role)
    return Token(access_token=token)


@router.get("/me", response_model=UserPublic)
def me(user: User = Depends(get_current_user)):
    return _to_public(user)


@router.post("/biometric/enroll", response_model=BiometricStatus)
def enroll_biometric(
    body: BiometricEnrollRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        template_hash = hash_biometric_template(body.template_base64)
    except Exception:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid base64 template")
    user.biometric_template_hash = template_hash
    user.biometric_enrolled_at = datetime.now(timezone.utc)
    user.biometric_notes = body.notes
    db.add(user)
    db.commit()
    db.refresh(user)
    return BiometricStatus(enrolled=True, enrolled_at=user.biometric_enrolled_at)


@router.get("/biometric/status", response_model=BiometricStatus)
def biometric_status(user: User = Depends(get_current_user)):
    return BiometricStatus(
        enrolled=user.biometric_template_hash is not None,
        enrolled_at=user.biometric_enrolled_at,
    )


def _to_public(user: User) -> UserPublic:
    r = user.role if user.role is not None else UserRole.MEMBER
    return UserPublic(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=RoleEnum(r.value),
        biometric_enrolled=user.biometric_template_hash is not None,
        created_at=user.created_at,
    )
