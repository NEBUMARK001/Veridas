from typing import Any

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.api import deps
from app.core import retrieval

router = APIRouter()

@router.post("/query", response_model=schemas.ChatResponse)
def query_documents(
    *,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
    query_in: schemas.ChatQuery,
) -> Any:
    """
    Chat with your documents.
    """
    # 1. Embed Query
    # TODO: Implement query expansion/HyDE here if desired
    embedding = retrieval.get_query_embedding(query_in.query)
    
    # 2. Retrieve Context
    citations = retrieval.retrieve_context(
        db=db,
        query_embedding=embedding,
        tenant_id=current_user.tenant_id,
        document_ids=query_in.document_ids
    )
    
    if not citations:
        return schemas.ChatResponse(
            answer="I couldn't find any relevant information in your documents.",
            sources=[],
            confidence_score=0.0
        )

    # 3. Generate Answer
    # Includes Re-ranking (optional, skipped for MVP)
    answer = retrieval.generate_answer(query_in.query, citations)
    
    return schemas.ChatResponse(
        answer=answer,
        sources=citations,
        confidence_score=citations[0].score if citations else 0.0
    )
