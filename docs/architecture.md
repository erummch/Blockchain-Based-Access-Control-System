# Architecture (through Week 3)

```mermaid
flowchart LR
  subgraph client [Browser]
    UI[React SPA]
  end
  subgraph api [Backend]
    FastAPI[FastAPI]
    DB[(SQLite)]
    Chain[Hash-linked blocks]
  end
  UI -->|REST JSON| FastAPI
  FastAPI --> DB
  Chain --> DB
```

## Components

- **Frontend (`frontend/`):** Vite + React; **Login**; dashboards for **Admin**, **User**, **Auditor**, **Viewer**; access-level explainer (Full control vs Read/Write).
- **Backend (`backend/`):** FastAPI; SQLite via SQLAlchemy; JWT + `bcrypt`; biometric template **hash** only.
- **Permission chain (Week 3):** Append-only **`chain_blocks`** table. Each block stores `prev_hash`, payload (JSON), and `block_hash = SHA-256(index | prev_hash | canonical_json(payload))`. **Folder grants** are payloads with `action: folder_grant`. Effective ACLs are computed by **replaying** the chain (last grant per user/folder wins).
- **Folders:** Seeded catalog (`finance`, `research`, `hr`, `projects`) for demos.

## Later weeks

- Replace or augment the hash-chain with a real distributed ledger / smart contracts.
- WebAuthn / FIDO2; production DB and deployment hardening.
