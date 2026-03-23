# Blockchain-Based Access Control System (BAC)

Course project — **9 weeks** (Week 1 complete; **Week 2** scope implemented in this repository).

## Team

| Name | Student ID |
|------|------------|
| Irfan Ali | CIHE240571 |
| Samanja | CIHE240553 |
| Suman | CIHE240590 |
| Erum | CIHE250268 |
| Aditi | CIHE240497 |

## Week 2 summary

- **Front-end (~20%, all contribute):** Login / Register, role home pages — **Admin**, **Member**, **Staff**.
- **Back-end:** Password hashing (`bcrypt`) + JWT; biometric **template hash** storage (no raw biometrics on disk).
- **Engineering:** Python + Jupyter-ready dependencies, Git workflow doc, documentation layout under `docs/`.

Detailed **per-member tasks:** [docs/WEEK2_TEAM_TASKS.md](docs/WEEK2_TEAM_TASKS.md).

## Prerequisites

- Python **3.10+**
- **Node.js 18+** and npm
- (Optional) Jupyter — for `notebooks/`

## Quick start

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API docs: http://127.0.0.1:8000/docs

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://127.0.0.1:5173

Register a user with role **admin**, **member**, or **staff**, then sign in. The app redirects to `/admin`, `/member`, or `/staff`.

### 3. Jupyter (optional)

```bash
cd backend
source .venv/bin/activate
python -m ipykernel install --user --name=bac-access --display-name="BAC Access"
jupyter notebook ../notebooks
```

## Git

This repo is initialized for local use. **Create a remote** on your Git host, then:

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

Workflow: [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

## Troubleshooting

- **`Internal Server Error` on login:** Restart the API after updating code. If you previously used another password-hashing library, **delete** `backend/bac_access.db` and register again (old password hashes may be invalid for the current `bcrypt` verifier).
- **Login works in Swagger but not in the app:** Start the API from the **`backend/`** folder so `bac_access.db` is created next to the app, and keep the UI dev server running (`npm run dev`) so `/api` proxies to port **8000**.

## Security notes (demo)

- Change `SECRET_KEY` via environment variable for any shared deployment.
- Set `allow_open_registration=False` in production and provision users administratively.
- Biometric data here is a **placeholder pipeline**; production systems should use vetted SDKs and policies.

## License

Educational project — specify license if required by your institution.
