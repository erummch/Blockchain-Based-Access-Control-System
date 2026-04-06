from sqlalchemy import text
from sqlalchemy.orm import Session

from app.chain_service import ensure_genesis
from app.database import SessionLocal, engine
from app.models import Folder


def migrate_legacy_user_roles() -> None:
    """Map Week 2 roles (member/staff) to Week 3 roles."""
    swaps = [
        ("member", "user"),
        ("MEMBER", "user"),
        ("staff", "auditor"),
        ("STAFF", "auditor"),
    ]
    try:
        with engine.begin() as conn:
            for old, new in swaps:
                conn.execute(text("UPDATE users SET role = :new WHERE role = :old"), {"old": old, "new": new})
    except Exception:
        pass


def seed_folders(db: Session) -> None:
    if db.query(Folder).first() is not None:
        return
    defaults = [
        ("finance", "Finance & payroll"),
        ("research", "Research datasets"),
        ("hr", "HR records"),
        ("projects", "Active projects"),
    ]
    for fid, name in defaults:
        db.add(Folder(id=fid, name=name))
    db.commit()


def run_startup_tasks() -> None:
    migrate_legacy_user_roles()
    db = SessionLocal()
    try:
        seed_folders(db)
        ensure_genesis(db)
    finally:
        db.close()
