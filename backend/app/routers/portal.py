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
    return PortalMessage(role="admin", message="Administrator console — manage policies and users (Week 2 scaffold).")


@router.get("/member", response_model=PortalMessage)
def member_home(_user: User = Depends(require_roles(UserRole.MEMBER))):
    return PortalMessage(role="member", message="Member area — view granted resources (Week 2 scaffold).")


@router.get("/staff", response_model=PortalMessage)
def staff_home(_user: User = Depends(require_roles(UserRole.STAFF))):
    return PortalMessage(role="staff", message="Staff workspace — operational tasks and approvals (Week 2 scaffold).")
