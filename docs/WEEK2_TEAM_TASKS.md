# Week 2 — team task split (5 members)

**Sprint goals:** development environment ready, Git workflow agreed, documentation scaffolded, **front-end ~20%** (login + role home pages), **back-end** authentication data (password + biometric template hash).

Everyone should run the app once and attend the Week 2 meeting with one short demo screenshot or screen share.

---

## Shared (all 5 — ~20% front-end participation)

- Run **frontend + backend** locally; confirm login and role redirect works.
- **Code review:** each member reviews at least one peer PR this week.
- **Meeting:** demo Login → Admin / Member / Staff routes.

---

## Per-member ownership

| Member | Student ID | Primary deliverables |
|--------|------------|----------------------|
| **Irfan Ali** | CIHE240571 | **Backend auth core:** JWT issuance, password verify/hash (`passlib` bcrypt), `/auth/login`, `/auth/register`; environment variables (`SECRET_KEY`). |
| **Samanja** | CIHE240553 | **Backend identity model:** SQLAlchemy `User` fields, role enum (`admin` / `member` / `staff`), biometric columns (`biometric_template_hash`, timestamps, notes); `/auth/biometric/*` contract. |
| **Suman** | CIHE240590 | **Front-end auth shell:** Login / Register tabs, `AuthContext`, token storage, API helper (`src/api.js`), routing to role paths. |
| **Erum** | CIHE250268 | **Front-end role views:** Admin / Member / Staff pages, shared layout, Member “simulate biometric enroll” demo wired to API. |
| **Aditi** | CIHE240497 | **Dev environment & docs:** Root `README`, this task matrix, `docs/GIT_WORKFLOW.md`; verify **Jupyter** kernel and `notebooks/` run; coordinate **Git remote** creation and first team push. |

---

## Course bullets mapped to owners

| Bullet | Owner(s) |
|--------|----------|
| Set up development environment (Python, Jupyter, libraries) | Aditi (checklist + doc); all install; Irfan verifies `backend/requirements.txt` |
| Create Git repository & workflow | Aditi (remote + rules); all clone + first branch |
| Documentation structure + initial README | Aditi + whole team (names/IDs proofread) |
| Front-end: Login, Admin, Member, Staff | Suman + Erum (split as above); all test |
| Back-end: authentication data (password, biometrics) | Irfan + Samanja (split as above) |

---

## Definition of done (Week 2)

- [ ] `README.md` lists team and run instructions.
- [ ] `docs/` contains workflow + this week’s plan.
- [ ] Backend starts with `uvicorn`; frontend with `npm run dev`.
- [ ] User can register, log in, and land on the correct role page.
- [ ] Biometric enrollment stores **only a hash** of the template blob (no raw image storage).
