from datetime import datetime
from enum import Enum

from pydantic import BaseModel, EmailStr, Field


class RoleEnum(str, Enum):
    admin = "admin"
    member = "member"
    staff = "staff"


class UserBase(BaseModel):
    email: EmailStr
    full_name: str = ""


class UserRegister(UserBase):
    password: str = Field(min_length=8, max_length=128)
    role: RoleEnum = RoleEnum.member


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
    """Client sends an opaque template blob (e.g. processed feature vector bytes as base64). Server stores only a hash."""

    template_base64: str = Field(..., min_length=16, description="Base64-encoded biometric template from device SDK")
    notes: str | None = Field(None, max_length=500)


class BiometricStatus(BaseModel):
    enrolled: bool
    enrolled_at: datetime | None = None
