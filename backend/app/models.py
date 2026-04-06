import enum
import json
from datetime import datetime

from sqlalchemy import DateTime, Enum, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


def _role_values(enum_cls: type[enum.Enum]) -> list[str]:
    return [e.value for e in enum_cls]


class UserRole(str, enum.Enum):
    ADMIN = "admin"
    USER = "user"
    AUDITOR = "auditor"
    VIEWER = "viewer"


class PermissionLevel(str, enum.Enum):
    """Folder permission stored on-chain (Week 3)."""

    FULL_CONTROL = "full_control"
    READ_WRITE = "read_write"
    READ = "read"


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(255), default="")
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[UserRole] = mapped_column(
        Enum(UserRole, values_callable=_role_values, native_enum=False),
        default=UserRole.USER,
        nullable=False,
    )
    biometric_template_hash: Mapped[str | None] = mapped_column(String(128), nullable=True)
    biometric_enrolled_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    biometric_notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Folder(Base):
    __tablename__ = "folders"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    name: Mapped[str] = mapped_column(String(255))


class ChainBlock(Base):
    """Append-only permission ledger (hash-linked blocks)."""

    __tablename__ = "chain_blocks"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    index: Mapped[int] = mapped_column(unique=True, index=True)
    prev_hash: Mapped[str] = mapped_column(String(64))
    block_hash: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    payload_json: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    @property
    def payload(self) -> dict:
        return json.loads(self.payload_json)
