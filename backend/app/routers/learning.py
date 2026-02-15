from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..deps import get_current_user, get_db, require_roles
from ..models import KnowledgeItem, KnowledgeStatus, User, UserRole
from ..schemas import CreateKnowledgeItemRequest, KnowledgeItemResponse, UpdateKnowledgeStatusRequest

router = APIRouter(prefix="/learning", tags=["learning"])


@router.post("/items", response_model=KnowledgeItemResponse)
def create_item(payload: CreateKnowledgeItemRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    item = KnowledgeItem(
        created_by=current_user.id,
        item_type=payload.item_type,
        title=payload.title,
        content=payload.content,
        status=KnowledgeStatus.draft,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.get("/items", response_model=list[KnowledgeItemResponse])
def list_items(status: KnowledgeStatus | None = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = select(KnowledgeItem).order_by(KnowledgeItem.created_at.desc())
    if status:
        query = query.where(KnowledgeItem.status == status)
    return db.scalars(query).all()


@router.patch("/items/{item_id}/status", response_model=KnowledgeItemResponse)
def update_item_status(
    item_id: str,
    payload: UpdateKnowledgeStatusRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.admin, UserRole.senior_practitioner)),
):
    item = db.get(KnowledgeItem, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    item.status = payload.status
    db.add(item)
    db.commit()
    db.refresh(item)
    return item