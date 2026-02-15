# Windows Server 2019 Deployment (Single Node)

## 1. Prerequisites

- Windows Server 2019 EC2 instance
- Docker Engine / Docker Desktop
- Open inbound ports:
  - 443 (public)
  - 80 (optional for redirect)
  - 22 or 3389 restricted to admin IP

## 2. Configure

```powershell
cd d:\gitRepos\Tuang\BeeBox\tcm-chatbot
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Update `backend/.env` with production values, especially `JWT_SECRET_KEY`.

## 3. Launch

```powershell
docker compose up -d --build
```

## 4. Initialize first admin

Use the register API endpoint and set role to `admin`.

## 5. Harden

- Restrict CORS in `backend/app/main.py`
- Put a TLS reverse proxy (IIS/Nginx/Caddy) in front of `web`
- Enable database backups to S3
- Add monitoring and log shipping