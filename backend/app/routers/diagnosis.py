from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..deps import get_current_user, get_db
from ..models import KnowledgeItem, KnowledgeStatus, SenderType, SessionMessage, TreatmentSession, User
from ..schemas import DiagnosisRequest, DiagnosisResponse
from ..services.diagnosis_engine import DiagnosisEngine

router = APIRouter(prefix="/diagnosis", tags=["diagnosis"])


@router.post("/sessions/{session_id}/suggest", response_model=DiagnosisResponse)
def suggest_for_session(
    session_id: str,
    payload: DiagnosisRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = db.get(TreatmentSession, session_id)
    if not session or session.practitioner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")

    approved = db.scalars(select(KnowledgeItem).where(KnowledgeItem.status == KnowledgeStatus.approved)).all()

    result = DiagnosisEngine.suggest(payload.practitioner_input, session.mode, approved)

    assistant_message = SessionMessage(
        session_id=session_id,
        sender=SenderType.assistant,
        content="\n".join(result.next_questions),
        metadata_json=result.model_dump(),
    )
    db.add(assistant_message)
    db.commit()

    return result