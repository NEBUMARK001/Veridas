import shutil
import os
import uuid
from typing import Any, List
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session

from app import models, schemas
from app.api import deps

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# MOCK DB for Document Uploads
MOCK_DOCUMENTS = []

@router.post("/upload", response_model=schemas.Document)
def upload_document(
    *,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
    file: UploadFile = File(...),
    title: str = Form(...),
    document_type: str = Form("general"),
) -> Any:
    # 1. Validation
    if file.content_type not in ["application/pdf", "text/plain", "application/octet-stream"]:
        # octet-stream common for some dev uploads
        pass 
        # raise HTTPException(status_code=400, detail="Only PDF and Text files are supported")
    
    # 2. Save file
    safe_filename = file.filename
    file_path = os.path.join(UPLOAD_DIR, f"{getattr(current_user, 'tenant_id', 'demo')}_{safe_filename}")
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    file_size = os.path.getsize(file_path)

    # 3. Create Mock Record
    doc_id = uuid.uuid4()
    
    new_doc = models.Document(
        id=doc_id,
        tenant_id=getattr(current_user, 'tenant_id', uuid.uuid4()),
        uploaded_by=getattr(current_user, 'id', uuid.uuid4()),
        title=title,
        file_name=safe_filename,
        file_path=file_path,
        file_size_bytes=file_size,
        mime_type=file.content_type,
        document_type=document_type,
        status="ready", 
        created_at=datetime.utcnow(),
        chunk_count=0 # Will be updated by indexing
    )
    
    # Store in memory
    MOCK_DOCUMENTS.insert(0, new_doc)

    # TRIGGER REAL INDEXING
    from app.core import retrieval
    try:
        retrieval.process_and_index_document(str(doc_id), title, file_path)
        new_doc.status = "indexed"
    except Exception as e:
        print(f"Indexing failed: {e}")
        new_doc.status = "index_failed"

    return new_doc

@router.get("/", response_model=List[schemas.Document])
def read_documents(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    return MOCK_DOCUMENTS
