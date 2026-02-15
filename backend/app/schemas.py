from datetime import datetime

from pydantic import BaseModel, EmailStr, Field

from .models import KnowledgeItemType, KnowledgeStatus, SenderType, SessionMode, UserRole


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    full_name: str = Field(min_length=2, max_length=255)
    role: UserRole = UserRole.practitioner


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    full_name: str
    role: UserRole
    is_active: bool


class UpdateProfileRequest(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=255)


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)


class CreateSessionRequest(BaseModel):
    patient_alias: str = Field(min_length=2, max_length=120)
    mode: SessionMode = SessionMode.diagnosis


class UpdateSessionModeRequest(BaseModel):
    mode: SessionMode


class SessionResponse(BaseModel):
    id: str
    patient_alias: str
    mode: SessionMode
    status: str
    created_at: datetime


class AddMessageRequest(BaseModel):
    content: str = Field(min_length=1)


class MessageResponse(BaseModel):
    id: str
    session_id: str
    sender: SenderType
    content: str
    metadata_json: dict | None
    created_at: datetime


class CreateKnowledgeItemRequest(BaseModel):
    item_type: KnowledgeItemType
    title: str = Field(min_length=3, max_length=255)
    content: str = Field(min_length=10)


class KnowledgeItemResponse(BaseModel):
    id: str
    item_type: KnowledgeItemType
    title: str
    content: str
    status: KnowledgeStatus
    created_at: datetime


class UpdateKnowledgeStatusRequest(BaseModel):
    status: KnowledgeStatus


class DiagnosisRequest(BaseModel):
    practitioner_input: str = Field(min_length=1)


class DiagnosisResponse(BaseModel):
    next_questions: list[str]
    possible_patterns: list[str]
    prescriptions: list[str]
    advice: list[str]
    red_flags: list[str]
    safety_note: str