# BAC backend (FastAPI)

## Run

From this directory, with virtualenv active:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

On startup: seed **folders**, create **genesis chain block**, migrate legacy `member`/`staff` → `user` / `auditor`.

## Configuration

Optional `.env` in this directory:

```
SECRET_KEY=your-long-random-string
ALLOW_OPEN_REGISTRATION=true
DATABASE_URL=sqlite:///./bac_access.db
```

## Key routes

| Method | Path | Notes |
|--------|------|-------|
| POST | `/auth/register` | Roles: `admin`, `user`, `auditor`, `viewer` |
| POST | `/auth/login` | Returns JWT |
| GET | `/auth/me` | Current user |
| POST | `/auth/biometric/enroll` | SHA-256 of template bytes |
| GET | `/auth/biometric/status` | Enrollment flag |
| GET | `/folders` | Folder catalog (authenticated) |
| GET | `/access/me` | Replay chain → grants for current user |
| POST | `/access/grant` | Admin: append `folder_grant` block |
| GET | `/chain/blocks` | Admin + Auditor |
| GET | `/chain/verify` | Admin + Auditor |
| GET | `/portal/admin` … `/portal/viewer` | Role smoke messages |
