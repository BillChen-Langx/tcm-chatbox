# TCM Practitioner Assistant

Initial implementation scaffold for:
- Learning Mode (capture practitioner knowledge)
- Diagnosis Mode (default mode for treatment sessions)
- Login and user profile management
- Session-based chatbot workflow
- Single-server deployment (Windows Server 2019 friendly via Docker Compose)

## Project Structure

- `backend`: FastAPI API, JWT auth, PostgreSQL persistence
- `frontend`: Next.js web app with left nav and center chatbot area
- `docker-compose.yml`: local/dev and single-node deployment baseline
- `docs/deployment-windows-2019.md`: deployment runbook

## Quick Start

1. Copy env templates:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

2. Start stack:

```powershell
docker compose up --build
```

3. Seed first admin user (via API):

```bash
POST http://localhost:8000/api/v1/auth/register
{
  "email": "admin@tcm.local",
  "password": "password123",
  "full_name": "Admin",
  "role": "admin"
}
```

4. Login from web UI:
- `http://localhost:3000/login`

Main page preview:

![TCM Assistant Main Page](docs/images/main-page.png)

## Current API Coverage

- Auth: register/login
- Users: profile read/update, change password
- Sessions: create/list/add messages/list messages/update mode
- Learning: create/list knowledge items, approve/reject (senior/admin)
- Diagnosis: mode-aware suggestion endpoint for a session

## Notes

- Current diagnosis engine is rule-based placeholder to be replaced with LLM + retrieval.
- Database schema auto-creates on startup.
- CORS is open for development and should be restricted in production.
