# Architecture (Week 2 draft)

```mermaid
flowchart LR
  subgraph client [Browser]
    UI[React SPA]
  end
  subgraph api [Backend]
    FastAPI[FastAPI]
    DB[(SQLite)]
  end
  UI -->|HTTPS JSON| FastAPI
  FastAPI --> DB
```

## Components

- **Frontend (`frontend/`):** Vite + React; login and role-specific dashboards; calls API via `/api` dev proxy.
- **Backend (`backend/`):** FastAPI; SQLite via SQLAlchemy; JWT bearer auth; password hashing with the `bcrypt` package.
- **Biometrics:** Client sends a **base64 template blob** (from a future device SDK). Server stores **SHA-256** of decoded bytes only.

## Later weeks (placeholder)

- Smart contract layer for access policies and audit trail
- Stronger identity (WebAuthn / FIDO2) and key management
- Production database and deployment hardening
