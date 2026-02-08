from typing import Optional, Dict, Any
from pydantic import BaseModel
from uuid import UUID
from datetime import datetime

class DocumentBase(BaseModel):
    title: str
    document_type: Optional[str] = "general"
    metadata_: Optional[Dict[str, Any]] = None

    class Config:
        populate_by_name = True

class DocumentCreate(DocumentBase):
    pass

class DocumentUpdate(DocumentBase):
    status: Optional[str] = None
    error_message: Optional[str] = None
    chunk_count: Optional[int] = None

class DocumentInDBBase(DocumentBase):
    id: UUID
    tenant_id: UUID
    uploaded_by: UUID
    file_name: str
    file_path: str
    file_size_bytes: int
    mime_type: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

class Document(DocumentInDBBase):
    pass
