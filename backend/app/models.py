import enum
import uuid
from datetime import datetime

from sqlalchemy import DateTime, Enum, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class UserRole(str, enum.Enum):
    admin = "admin"
    senior_practitioner = "senior_practitioner"
    practitioner = "practitioner"


class SessionMode(str, enum.Enum):
    diagnosis = "diagnosis"
    learning = "learning"


class SenderType(str, enum.Enum):
    practitioner = "practitioner"
    assistant = "assistant"
    system = "system"


class KnowledgeItemType(str, enum.Enum):
    question_flow = "question_flow"
    prescription_rule = "prescription_rule"
    advice_template = "advice_template"


class KnowledgeStatus(str, enum.Enum):
    draft = "draft"
    approved = "approved"
    rejected = "rejected"


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(255))
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[UserRole] = mapped_column(Enum(UserRole), default=UserRole.practitioner, nullable=False)
    is_active: Mapped[bool] = mapped_column(default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    sessions: Mapped[list["TreatmentSession"]] = relationship(back_populates="practitioner")


class TreatmentSession(Base):
    __tablename__ = "treatment_sessions"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    practitioner_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    patient_alias: Mapped[str] = mapped_column(String(120), index=True)
    mode: Mapped[SessionMode] = mapped_column(Enum(SessionMode), default=SessionMode.diagnosis)
    status: Mapped[str] = mapped_column(String(40), default="open")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    practitioner: Mapped[User] = relationship(back_populates="sessions")
    messages: Mapped[list["SessionMessage"]] = relationship(back_populates="session", cascade="all, delete-orphan")


class SessionMessage(Base):
    __tablename__ = "session_messages"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id: Mapped[str] = mapped_column(ForeignKey("treatment_sessions.id"), index=True)
    sender: Mapped[SenderType] = mapped_column(Enum(SenderType))
    content: Mapped[str] = mapped_column(Text)
    metadata_json: Mapped[dict | None] = mapped_column(JSONB, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    session: Mapped[TreatmentSession] = relationship(back_populates="messages")


class KnowledgeItem(Base):
    __tablename__ = "clinical_knowledge_items"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    created_by: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    item_type: Mapped[KnowledgeItemType] = mapped_column(Enum(KnowledgeItemType), index=True)
    title: Mapped[str] = mapped_column(String(255))
    content: Mapped[str] = mapped_column(Text)
    status: Mapped[KnowledgeStatus] = mapped_column(Enum(KnowledgeStatus), default=KnowledgeStatus.draft, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())