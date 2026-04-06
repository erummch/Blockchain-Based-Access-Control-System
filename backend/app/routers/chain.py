from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth_core import require_roles
from app.chain_service import verify_chain
from app.database import get_db
from app.models import ChainBlock, User, UserRole
from app.schemas import ChainBlockOut, ChainVerifyResponse

router = APIRouter(prefix="/chain", tags=["chain"])


@router.get("/blocks", response_model=list[ChainBlockOut])
def list_blocks(
    _user: User = Depends(require_roles(UserRole.ADMIN, UserRole.AUDITOR)),
    db: Session = Depends(get_db),
):
    blocks = db.query(ChainBlock).order_by(ChainBlock.index.asc()).all()
    return [
        ChainBlockOut(
            index=b.index,
            prev_hash=b.prev_hash,
            block_hash=b.block_hash,
            payload=b.payload,
            created_at=b.created_at,
        )
        for b in blocks
    ]


@router.get("/verify", response_model=ChainVerifyResponse)
def verify_ledger(
    _user: User = Depends(require_roles(UserRole.ADMIN, UserRole.AUDITOR)),
    db: Session = Depends(get_db),
):
    count = db.query(ChainBlock).count()
    return ChainVerifyResponse(valid=verify_chain(db), block_count=count)
