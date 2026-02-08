from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.document import Document
from app.schemas.document import DocumentCreate, DocumentUpdate

def get(db: Session, id: UUID) -> Optional[Document]:
    return db.query(Document).filter(Document.id == id).first()

def get_multi_by_tenant(
    db: Session, *, tenant_id: UUID, skip: int = 0, limit: int = 100
) -> List[Document]:
    return (
        db.query(Document)
        .filter(Document.tenant_id == tenant_id)
        .offset(skip)
        .limit(limit)
        .all()
    )

def create(
    db: Session, *, obj_in: DocumentCreate, uploader_id: UUID, tenant_id: UUID, file_info: dict
) -> Document:
    db_obj = Document(
        title=obj_in.title,
        document_type=obj_in.document_type,
        metadata_=obj_in.metadata,
        uploaded_by=uploader_id,
        tenant_id=tenant_id,
        file_name=file_info["file_name"],
        file_path=file_info["file_path"],
        file_size_bytes=file_info["file_size_bytes"],
        mime_type=file_info["mime_type"],
        status="pending"
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def update(
    db: Session, *, db_obj: Document, obj_in: DocumentUpdate
) -> Document:
    update_data = obj_in.model_dump(exclude_unset=True)
    if update_data.get("metadata"):
        update_data["metadata_"] = update_data.pop("metadata")
    
    for field, value in update_data.items():
        setattr(db_obj, field, value)
    
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj
