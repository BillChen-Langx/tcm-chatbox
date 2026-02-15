from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..deps import get_current_user, get_db
from ..models import SenderType, SessionMessage, TreatmentSession, User
from ..schemas import AddMessageRequest, CreateSessionRequest, MessageResponse, SessionResponse, UpdateSessionModeRequest

router = APIRouter(prefix="/sessions", tags=["sessions"])


@router.post("", response_model=SessionResponse)
def create_session(payload: CreateSessionRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    session = TreatmentSession(
        practitioner_id=current_user.id,
        patient_alias=payload.patient_alias,
        mode=payload.mode,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.get("", response_model=list[SessionResponse])
def list_sessions(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.scalars(
        select(TreatmentSession)
        .where(TreatmentSession.practitioner_id == current_user.id)
        .order_by(TreatmentSession.created_at.desc())
    ).all()


@router.patch("/{session_id}/mode", response_model=SessionResponse)
def update_mode(
    session_id: str,
    payload: UpdateSessionModeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = db.get(TreatmentSession, session_id)
    if not session or session.practitioner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")

    session.mode = payload.mode
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.get("/{session_id}/messages", response_model=list[MessageResponse])
def list_messages(session_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    session = db.get(TreatmentSession, session_id)
    if not session or session.practitioner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")

    return db.scalars(
        select(SessionMessage)
        .where(SessionMessage.session_id == session_id)
        .order_by(SessionMessage.created_at.asc())
    ).all()


@router.post("/{session_id}/messages", response_model=MessageResponse)
def add_message(session_id: str, payload: AddMessageRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    session = db.get(TreatmentSession, session_id)
    if not session or session.practitioner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")

    message = SessionMessage(
        session_id=session_id,
        sender=SenderType.practitioner,
        content=payload.content,
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message