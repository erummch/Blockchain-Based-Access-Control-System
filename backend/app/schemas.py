from datetime import datetime
from enum import Enum

from pydantic import BaseModel, EmailStr, Field


class RoleEnum(str, Enum):
    admin = "admin"
    user = "user"
    auditor = "auditor"
    viewer = "viewer"


class PermissionLevelEnum(str, Enum):
    full_control = "full_control"
    read_write = "read_write"
    read = "read"


class UserBase(BaseModel):
    email: EmailStr
    full_name: str = ""


class UserRegister(UserBase):
    password: str = Field(min_length=8, max_length=128)
    role: RoleEnum = RoleEnum.user


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    sub: str
    role: str


class UserPublic(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: RoleEnum
    biometric_enrolled: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class BiometricEnrollRequest(BaseModel):
    template_base64: str = Field(..., min_length=16, description="Base64-encoded biometric template from device SDK")
    notes: str | None = Field(None, max_length=500)


class BiometricStatus(BaseModel):
    enrolled: bool
    enrolled_at: datetime | None = None


class FolderOut(BaseModel):
    id: str
    name: str

    model_config = {"from_attributes": True}


class GrantRequest(BaseModel):
    grantee_email: EmailStr
    folder_id: str = Field(..., min_length=1, max_length=64)
    level: PermissionLevelEnum


class ChainBlockOut(BaseModel):
    index: int
    prev_hash: str
    block_hash: str
    payload: dict
    created_at: datetime


class AccessGrantRow(BaseModel):
    folder_id: str
    folder_name: str
    level: str
    capabilities: list[str]


class MyAccessResponse(BaseModel):
    email: str
    grants: list[AccessGrantRow]


class ChainVerifyResponse(BaseModel):
    valid: bool
    block_count: int
