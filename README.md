# VERIDAS - B2B Enterprise RAG Platform

Veridas is an enterprise-grade RAG platform enabling secure chat with internal documents.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, TypeScript
- **Backend**: FastAPI, Python 3.11
- **Database**: PostgreSQL with pgvector
- **Queue**: Redis + Celery
- **RAG**: LlamaIndex

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- Python 3.11+

### Installation

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd Veridas
   ```

2. **Start Infrastructure (DB + Redis)**
   ```bash
   docker-compose up -d
   ```

3. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Documentation
See `docs/` for system design and architecture details.
