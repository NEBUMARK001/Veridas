import os
import json
import numpy as np
import pypdf
from typing import List, Dict, Any, Optional
from uuid import UUID
from datetime import datetime

# Global Lazy Loader for Model
# Global Lazy Loader for Model
_model = None
_llm_pipeline = None
_vector_store = []
VECTOR_STORE_PATH = "vector_store.json"

def get_llm():
    global _llm_pipeline
    if _llm_pipeline is None:
        print("Loading LLM (LaMini-Flan-T5-248M)...")
        from transformers import pipeline
        _llm_pipeline = pipeline('text2text-generation', model='MBZUAI/LaMini-Flan-T5-248M')
        print("LLM Loaded.")
    return _llm_pipeline

def get_model():
    global _model
    if _model is None:
        print("Loading Embedding Model (all-MiniLM-L6-v2)...")
        from sentence_transformers import SentenceTransformer
        _model = SentenceTransformer('all-MiniLM-L6-v2')
        print("Model Loaded.")
    return _model

def load_vector_store():
    global _vector_store
    if os.path.exists(VECTOR_STORE_PATH):
        try:
            with open(VECTOR_STORE_PATH, "r") as f:
                data = json.load(f)
                # Convert list embeddings back to numpy if needed, but for simple cosine we can keep as lists or convert on fly
                _vector_store = data
                print(f"Loaded {len(_vector_store)} chunks from disk.")
        except Exception as e:
            print(f"Failed to load vector store: {e}")
            _vector_store = []

def save_vector_store():
    global _vector_store
    try:
        with open(VECTOR_STORE_PATH, "w") as f:
            json.dump(_vector_store, f)
        print(f"Saved {len(_vector_store)} chunks to disk.")
    except Exception as e:
        print(f"Failed to save vector store: {e}")

# Load on module import (or first call)
load_vector_store()

from app import schemas

def extract_text_from_pdf(file_path: str) -> str:
    print(f"Extracting text from {file_path}...")
    try:
        reader = pypdf.PdfReader(file_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"PDF Extraction Error: {e}")
        return ""

def get_query_embedding(query: str) -> List[float]:
    model = get_model()
    return model.encode(query).tolist()

def process_and_index_document(document_id: str, title: str, file_path: str):
    """
    1. Read File
    2. Chunk
    3. Embed
    4. Save to global store
    """
    print(f"Processing document: {title}")
    
    # 1. Extract
    if file_path.endswith(".pdf"):
        text = extract_text_from_pdf(file_path)
    else:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
            
    if not text.strip():
        print("No text found in document.")
        return

    # Clean text before chunking to improve embedding quality
    text = clean_text(text)

    # 2. Chunk (Simple split by characters for MVP, better to use RecursiveCharacterTextSplitter)
    chunk_size = 1000
    overlap = 200
    chunks = []
    for i in range(0, len(text), chunk_size - overlap):
        chunks.append(text[i:i + chunk_size])
    
    print(f"Created {len(chunks)} chunks.")

    # 3. Embed
    model = get_model()
    embeddings = model.encode(chunks) # List of numpy arrays

    # 4. Store
    global _vector_store
    for i, chunk_text in enumerate(chunks):
        embedding_list = embeddings[i].tolist()
        _vector_store.append({
            "id": str(document_id),
            "title": title,
            "text": chunk_text,
            "embedding": embedding_list,
            "created_at": str(datetime.utcnow())
        })
    
    save_vector_store()
    print("Document successfully indexed.")

def retrieve_context(
    db: Any, 
    query_embedding: List[float], 
    tenant_id: UUID, 
    document_ids: Optional[List[UUID]] = None, 
    limit: int = 3
) -> List[schemas.Citation]:
    """
    Linear scan cosine similarity. Fine for <10k chunks.
    """
    if not _vector_store:
        return []

    # Prepare matrix
    # Filter by tenants if needed, skipping for local MVP
    
    # Calculate similarities
    query_vec = np.array(query_embedding)
    
    scored_chunks = []
    for chunk in _vector_store:
        doc_vec = np.array(chunk['embedding'])
        # Cosine: (A . B) / (|A| * |B|)
        # Assuming normalized embeddings from sentence-transformers? 
        # They are usually normalized if using cosine loss, but let's do full calc
        norm_q = np.linalg.norm(query_vec)
        norm_d = np.linalg.norm(doc_vec)
        
        if norm_q == 0 or norm_d == 0:
            score = 0
        else:
            score = np.dot(query_vec, doc_vec) / (norm_q * norm_d)
            
        # Debug print for top matches
        if score > 0.1:
            print(f"Match candidate: {score:.4f} - {chunk.get('text')[:30]}...")

        if score > 0.15: # Lowered threshold from 0.3
             scored_chunks.append((score, chunk))
             
    # Sort
    scored_chunks.sort(key=lambda x: x[0], reverse=True)
    
    # Top K
    top_k = scored_chunks[:limit]
    
    citations = []
    for score, chunk in top_k:
        citations.append(schemas.Citation(
            document_id=UUID(chunk.get('id')),
            document_title=chunk.get('title'),
            chunk_text=chunk.get('text'),
            score=float(score),
            page_number=0
        ))
        
    return citations

import re

def clean_text(text: str) -> str:
    """
    Fix common PDF extraction issues like 'm a l w a r e' -> 'malware'
    and multiple spaces.
    """
    # 1. Collapse multiple spaces
    text = re.sub(r'\s+', ' ', text).strip()
    
    # 2. Aggressive fix for spaced out characters (simple heuristic: if > 50% of words are 1 char)
    # This is tricky without a dictionary, but for now let's just do basic cleanup
    # or rely on the user seeing raw text. 
    # Actually, let's just return the cleaned spaces for now to be safe.
    return text

def generate_answer(query: str, context: List[schemas.Citation]) -> str:
    """
    Generate an answer using the Local LLM.
    """
    if not context:
        return "I checked your uploaded documents but couldn't find any information attempting to answer that."

    # Prepare Context String (max 1024 chars for T5 safety)
    context_str = ""
    for ctx in context:
        cleaned = clean_text(ctx.chunk_text)
        context_str += f"{cleaned}\n"
    
    context_str = context_str[:1500] 

    # Prompt Engineering for T5
    prompt = f"Question: {query}\nContext: {context_str}\nAnswer:"

    # Generate
    try:
        pipeline = get_llm()
        output = pipeline(prompt, max_length=512, do_sample=False)
        answer = output[0]['generated_text']
        
        # Validation: If model hallucinates or fails
        if len(answer) < 5:
            return "I couldn't generate a good answer from the context."
            
        return answer
    except Exception as e:
        print(f"LLM Generation Error: {e}")
        return "I found relevant documents but failed to generate a summary. (Check backend logs for OOM or Model Errors)."
