from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.auth_core import require_roles
from app.models import User, UserRole

router = APIRouter(prefix="/portal", tags=["portal"])


class PortalMessage(BaseModel):
    role: str
    message: str


@router.get("/admin", response_model=PortalMessage)
def admin_home(_user: User = Depends(require_roles(UserRole.ADMIN))):
    return PortalMessage(
        role="admin",
        message="Admin dashboard — manage folder permissions and record grants on the permission chain (Week 3).",
    )


@router.get("/user", response_model=PortalMessage)
def user_home(_user: User = Depends(require_roles(UserRole.USER))):
    return PortalMessage(
        role="user",
        message="User home — folders and access levels assigned to you appear under My access.",
    )


@router.get("/auditor", response_model=PortalMessage)
def auditor_home(_user: User = Depends(require_roles(UserRole.AUDITOR))):
    return PortalMessage(
        role="auditor",
        message="Auditor — inspect append-only chain blocks and run integrity verification.",
    )


@router.get("/viewer", response_model=PortalMessage)
def viewer_home(_user: User = Depends(require_roles(UserRole.VIEWER))):
    return PortalMessage(
        role="viewer",
        message="Viewer — read-focused access; folder visibility follows on-chain grants (typically read level).",
    )


@router.get("/member", response_model=PortalMessage, deprecated=True)
def member_legacy(_user: User = Depends(require_roles(UserRole.USER))):
    return PortalMessage(
        role="user",
        message="User home — folders and access levels assigned to you appear under My access.",
    )


@router.get("/staff", response_model=PortalMessage, deprecated=True)
def staff_legacy(_user: User = Depends(require_roles(UserRole.AUDITOR))):
    return PortalMessage(
        role="auditor",
        message="Auditor — inspect append-only chain blocks and run integrity verification.",
    )
