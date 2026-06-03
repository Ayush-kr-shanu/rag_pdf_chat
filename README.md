# Chat PDF RAG (Node.js + Ollama + Qdrant)

A lightweight RAG API that:
- uploads a PDF,
- chunks and embeds its text,
- stores vectors in Qdrant,
- answers questions using Ollama (`qwen3`) from retrieved context.

## Tech Stack
- Node.js + Express
- Ollama (`qwen3`)
- Qdrant (vector database)
- LangChain + Qdrant JS client

## Quick Setup (Recommended Order)

### 1) Install Ollama
Install Ollama from the official website:
- https://ollama.com/download

Verify installation:
```bash
ollama --version
```

### 2) Pull the Qwen3 model in Ollama
```bash
ollama pull qwen3
```

Optional: test it quickly
```bash
ollama run qwen3
```

### 3) Install Docker
Install Docker Desktop:
- https://www.docker.com/products/docker-desktop/

Verify:
```bash
docker --version
```

### 4) Run Qdrant in Docker
Start Qdrant locally on port `6333`:
```bash
docker run -d --name qdrant -p 6333:6333 qdrant/qdrant
```

Check container is running:
```bash
docker ps
```

### 5) Install project dependencies
From project root:
```bash
npm install
```

### 6) Create the Qdrant collection
```bash
npm run collection
```

### 7) Start the API server
```bash
npm run dev
```

Server runs at:
- `http://localhost:3000`

---

## API Endpoints

Base URL:
- `http://localhost:3000/api`

### 1) Upload PDF
- **Method:** `POST`
- **Endpoint:** `/upload`
- **Content-Type:** `multipart/form-data`
- **Field name:** `pdf`

#### cURL
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "pdf=@./sample.pdf"
```

#### PowerShell
```powershell
curl.exe -X POST http://localhost:3000/api/upload -F "pdf=@sample.pdf"
```

Success response:
```json
{
  "message": "PDF processed and indexed successfully"
}
```

### 2) Chat with your indexed PDF data
- **Method:** `POST`
- **Endpoint:** `/chat`
- **Content-Type:** `application/json`

Request body:
```json
{
  "query": "What are the key points from the PDF?"
}
```

#### cURL
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query":"What is this PDF about?"}'
```

#### PowerShell
```powershell
curl.exe -X POST http://localhost:3000/api/chat `
  -H "Content-Type: application/json" `
  -d "{\"query\":\"What is this PDF about?\"}"
```

Success response:
```json
{
  "answer": "...model response based on retrieved context..."
}
```

---

## Project Scripts

- `npm run dev` -> start API with nodemon
- `npm run collection` -> create Qdrant collection

## Notes

- The app is configured to use Qdrant at `localhost:6333`.
- Ollama model is configured as `qwen3`.
- If Docker/Qdrant is not running, vector operations will fail.

## Troubleshooting

### Qdrant connection error
- Ensure Docker is running.
- Ensure Qdrant container is up:
  ```bash
  docker ps
  ```
- Restart Qdrant:
  ```bash
  docker restart qdrant
  ```

### Ollama/model not found
- Make sure Ollama app/service is running.
- Pull model again:
  ```bash
  ollama pull qwen3
  ```

### Port already in use
- API uses `3000`
- Qdrant uses `6333`
- Stop conflicting apps or change ports in code/config.

---

## Minimal Run Checklist

1. Install Ollama
2. `ollama pull qwen3`
3. Install Docker
4. `docker run -d --name qdrant -p 6333:6333 qdrant/qdrant`
5. `npm install`
6. `npm run collection`
7. `npm run dev`
8. Test `/api/upload` then `/api/chat`
