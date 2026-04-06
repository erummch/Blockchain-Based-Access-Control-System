import hashlib
import json
from typing import Any

from sqlalchemy.orm import Session

from app.models import ChainBlock, PermissionLevel


def canonical_json(payload: dict[str, Any]) -> str:
    return json.dumps(payload, sort_keys=True, separators=(",", ":"))


def compute_block_hash(index: int, prev_hash: str, payload: dict[str, Any]) -> str:
    body = f"{index}|{prev_hash}|{canonical_json(payload)}"
    return hashlib.sha256(body.encode("utf-8")).hexdigest()


def append_block(db: Session, payload: dict[str, Any]) -> ChainBlock:
    last = db.query(ChainBlock).order_by(ChainBlock.index.desc()).first()
    if last is None:
        idx = 0
        prev = "0" * 64
    else:
        idx = last.index + 1
        prev = last.block_hash
    block_hash = compute_block_hash(idx, prev, payload)
    row = ChainBlock(index=idx, prev_hash=prev, block_hash=block_hash, payload_json=canonical_json(payload))
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


def ensure_genesis(db: Session) -> None:
    if db.query(ChainBlock).first() is None:
        append_block(db, {"action": "genesis", "project": "BAC", "week": 3})


def replay_folder_grants(db: Session) -> dict[str, dict[str, str]]:
    """Last grant per (grantee_email, folder_id) wins."""
    blocks = db.query(ChainBlock).order_by(ChainBlock.index.asc()).all()
    acl: dict[str, dict[str, str]] = {}
    for b in blocks:
        try:
            p = json.loads(b.payload_json)
        except json.JSONDecodeError:
            continue
        if p.get("action") != "folder_grant":
            continue
        email = str(p.get("grantee_email", "")).lower().strip()
        fid = str(p.get("folder_id", "")).strip()
        level = str(p.get("level", "")).strip()
        if not email or not fid or not level:
            continue
        acl.setdefault(email, {})[fid] = level
    return acl


def verify_chain(db: Session) -> bool:
    blocks = db.query(ChainBlock).order_by(ChainBlock.index.asc()).all()
    prev = "0" * 64
    for i, b in enumerate(blocks):
        if b.index != i:
            return False
        if b.prev_hash != prev:
            return False
        try:
            payload = json.loads(b.payload_json)
        except json.JSONDecodeError:
            return False
        if compute_block_hash(b.index, b.prev_hash, payload) != b.block_hash:
            return False
        prev = b.block_hash
    return True


def level_capability_summary(level: str) -> list[str]:
    try:
        pl = PermissionLevel(level)
    except ValueError:
        return []
    if pl == PermissionLevel.FULL_CONTROL:
        return ["read", "write", "delete", "manage_access", "record_on_chain"]
    if pl == PermissionLevel.READ_WRITE:
        return ["read", "write"]
    return ["read"]
