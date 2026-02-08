from typing import List, Optional, Any, Dict
from pydantic import BaseModel
from uuid import UUID

class ChatQuery(BaseModel):
    query: str
    document_ids: Optional[List[UUID]] = None
    conversation_id: Optional[str] = None

class Citation(BaseModel):
    document_id: UUID
    document_title: str
    page_number: Optional[int] = None
    chunk_text: str
    score: float

class ChatResponse(BaseModel):
    answer: str
    sources: List[Citation]
    confidence_score: float
