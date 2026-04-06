# Week 3 — team task split (5 members)

**Sprint goals:** front-end **~80% (all contribute)** with **Login**, **User**, **Admin dashboard**, **Auditor**, **Viewer**; explain **Full control** vs **Read/Write**; back-end continues **auth + biometrics** and adds **on-chain-style** records for **folder permissions**; keep dev environment, Git, and docs current.

---

## Shared (all 5 — ~80% front-end participation)

- Run full stack; each person completes at least one UI flow in the weekly report (login, grant, my-access, auditor chain, viewer).
- **Meeting demo:** admin records a grant → user/viewer sees folder → auditor shows blocks + verify.
- **Course bullets:** environment + Git + docs remain shared (see bottom).

---

## Quick reference — ownership

| Member | Student ID | Focus area |
|--------|------------|------------|
| Irfan Ali | CIHE240571 | JWT/auth alignment with new roles; `/access/grant` security |
| Samanja | CIHE240553 | `Folder`, `ChainBlock`, permission levels; replay + verify semantics API |
| Suman | CIHE240590 | Routing (`/user`, `/viewer`, `/auditor`, `/admin`), login/register roles, API wiring |
| Erum | CIHE250268 | Admin grant UI, User/My access table, Auditor chain UI, Viewer layout |
| Aditi | CIHE240497 | `WEEK3_TEAM_TASKS.md`, README Week 3, architecture diagram/note, Jupyter checklist |

**Report helper:** cite files such as `backend/app/chain_service.py`, `routers/access.py`, `routers/chain.py`, `frontend/src/pages/AdminPage.jsx`, `AccessLevelsExplainer.jsx`.

---

## Access control (course question)

| Level | Meaning in this prototype |
|-------|---------------------------|
| **Full control** | Read/write/delete content; delegate who may access; admins record grants on chain. |
| **Read / Write** | Read and modify content; **does not** include changing other users’ access or chain administration. |
| **Read** | View-only; typical for **Viewer** grants. |

---

## Course bullets → owners

| Bullet | Primary |
|--------|---------|
| Development environment | Aditi (doc); all verify `pip` + `npm` |
| Git / workflow | Aditi + team PR practice |
| Project documentation / README | Aditi + all proofread |
| Front-end 80% + Login + dashboards | Suman + Erum; all test |
| Back-end auth + biometrics | Irfan (+ Week 2 continuity) |
| Data on chain: folder permissions | Samanja + Irfan (API + persistence) |

---

## Definition of done (Week 3)

- [ ] Four roles work: **admin**, **user**, **auditor**, **viewer** (legacy `member` / `staff` URLs redirect to `/user` / `/auditor`).
- [ ] **Admin** can grant **full_control**, **read_write**, or **read** on seeded folders; grant appends a **hash-linked** block.
- [ ] **User** and **Viewer** see **My access** derived from replaying the chain.
- [ ] **Auditor** (and **Admin**) can list blocks and run **verify**.
- [ ] UI explains **Full control** vs **Read/Write** (`AccessLevelsExplainer`).
- [ ] `README.md` / `docs/architecture.md` mention Week 3.
