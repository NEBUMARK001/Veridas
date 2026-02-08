import os
from typing import List, Dict, Any
from uuid import UUID

from llama_index import SimpleDirectoryReader, VectorStoreIndex, ServiceContext
from llama_index.node_parser import SimpleNodeParser
from llama_index.text_splitter import TokenTextSplitter
from llama_index.embeddings import OpenAIEmbedding
from llama_index.vector_stores import PGVectorStore
from llama_index.storage.storage_context import StorageContext
import pypdf

from presidio_analyzer import AnalyzerEngine
from presidio_anonymizer import AnonymizerEngine

from sqlalchemy.orm import Session
from app.core.config import settings
from app.models.document import Document, DocumentChunk
from app import crud

# Initialize PII Engines
analyzer = AnalyzerEngine()
anonymizer = AnonymizerEngine()

def extract_text_from_pdf(file_path: str) -> str:
    reader = pypdf.PdfReader(file_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

def anonymize_text(text: str) -> str:
    results = analyzer.analyze(text=text, entities=["PHONE_NUMBER", "EMAIL_ADDRESS", "CREDIT_CARD", "US_SSN"], language='en')
    anonymized_result = anonymizer.anonymize(text=text, analyzer_results=results)
    return anonymized_result.text

def process_and_index_document(db: Session, document: Document):
    try:
        # 1. Extract Text
        print(f"Extracting text from {document.file_path}")
        raw_text = extract_text_from_pdf(document.file_path)
        
        # 2. PII Masking
        print("Masking PII...")
        clean_text = anonymize_text(raw_text)
        
        # 3. Chunking
        # TODO: Move to LlamaIndex abstractions for better integration, 
        # but manual control here allows strict alignment with DB schema
        text_splitter = TokenTextSplitter(chunk_size=512, chunk_overlap=128)
        chunks = text_splitter.split_text(clean_text)
        
        print(f"Generated {len(chunks)} chunks")
        
        # 4. Embed and Store (Custom Implementation to generic pgvector via SQLAlchemy)
        # Using OpenAI for now as per design (or mock if no key)
        # We need to use LlamaIndex's embedding or raw OpenAI
        
        # Strategy: Create DocumentChunk records in DB
        
        # Ensure we have embedding function
        # embed_model = OpenAIEmbedding() # Requires OPENAI_API_KEY
        
        # Mock embedding for MVP without valid key to avoid crash, 
        # or use sentence-transformers if local
        
        from sentence_transformers import SentenceTransformer
        model = SentenceTransformer('all-MiniLM-L6-v2')
        
        for i, chunk_text in enumerate(chunks):
             embedding = model.encode(chunk_text).tolist()
             
             db_chunk = DocumentChunk(
                 tenant_id=document.tenant_id,
                 document_id=document.id,
                 chunk_index=i,
                 chunk_text=chunk_text,
                 embedding=embedding,
                 token_count=len(chunk_text.split()), # Rough approx
                 metadata_={"source": "veridas_mvp"}
             )
             db.add(db_chunk)
        
        document.status = "ready"
        document.chunk_count = len(chunks)
        db.commit()
        print("Document processing complete.")

    except Exception as e:
        print(f"Error processing document: {e}")
        document.status = "failed"
        document.error_message = str(e)
        db.commit()
