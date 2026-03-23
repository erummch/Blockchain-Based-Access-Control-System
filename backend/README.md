# BAC backend (FastAPI)

## Run

From this directory, with virtualenv active:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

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
| POST | `/auth/register` | Demo registration (disable in prod) |
| POST | `/auth/login` | Returns JWT |
| GET | `/auth/me` | Current user |
| POST | `/auth/biometric/enroll` | Stores SHA-256 of template bytes |
| GET | `/auth/biometric/status` | Enrollment flag |
| GET | `/portal/admin` | Requires `admin` role |
| GET | `/portal/member` | Requires `member` role |
| GET | `/portal/staff` | Requires `staff` role |
