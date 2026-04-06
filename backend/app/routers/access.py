from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth_core import get_current_user, require_roles
from app.chain_service import append_block, level_capability_summary, replay_folder_grants
from app.database import get_db
from app.models import Folder, User, UserRole
from app.schemas import AccessGrantRow, FolderOut, GrantRequest, MyAccessResponse

router = APIRouter(tags=["access"])


@router.get("/folders", response_model=list[FolderOut])
def list_folders(_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Folder).order_by(Folder.id.asc()).all()


@router.get("/access/me", response_model=MyAccessResponse)
def my_access(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    acl = replay_folder_grants(db)
    by_email = acl.get(user.email.lower(), {})
    rows: list[AccessGrantRow] = []
    for folder_id, level in sorted(by_email.items()):
        folder = db.query(Folder).filter(Folder.id == folder_id).first()
        name = folder.name if folder else folder_id
        rows.append(
            AccessGrantRow(
                folder_id=folder_id,
                folder_name=name,
                level=level,
                capabilities=level_capability_summary(level),
            )
        )
    return MyAccessResponse(email=user.email, grants=rows)


@router.post("/access/grant", response_model=dict)
def grant_folder_access(
    body: GrantRequest,
    admin: User = Depends(require_roles(UserRole.ADMIN)),
    db: Session = Depends(get_db),
):
    grantee = db.query(User).filter(User.email == body.grantee_email).first()
    if grantee is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Grantee email is not registered")
    folder = db.query(Folder).filter(Folder.id == body.folder_id).first()
    if folder is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown folder_id")
    payload = {
        "action": "folder_grant",
        "folder_id": body.folder_id,
        "grantee_email": grantee.email,
        "level": body.level.value,
        "granted_by": admin.email,
    }
    block = append_block(db, payload)
    return {
        "recorded": True,
        "block_index": block.index,
        "block_hash": block.block_hash,
        "folder_id": body.folder_id,
        "grantee_email": grantee.email,
        "level": body.level.value,
    }
