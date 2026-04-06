# Week 2 — team task split (5 members)

> **Note (Week 3+):** Product roles are now **admin**, **user**, **auditor**, **viewer** (replacing member/staff). See [WEEK3_TEAM_TASKS.md](./WEEK3_TEAM_TASKS.md).

**Sprint goals:** development environment ready, Git workflow agreed, documentation scaffolded, **front-end ~20%** (login + role home pages), **back-end** authentication data (password + biometric template hash).

Everyone should run the app once and attend the Week 2 meeting with one short demo screenshot or screen share.

---

## Shared (all 5 — ~20% front-end participation)

- Run **frontend + backend** locally; confirm login and role redirect works.
- **Code review:** each member reviews at least one peer PR this week.
- **Meeting:** demo Login → Admin / Member / Staff routes.

---

## Per-member ownership

Use the subsections below when writing your **weekly report**: copy the “Evidence you can cite” bullets into your appendix or screenshot list, and paraphrase “Activities” into your “work completed” narrative.

### Quick reference

| Member | Student ID | Focus area |
|--------|------------|------------|
| Irfan Ali | CIHE240571 | Backend authentication (JWT + passwords) |
| Samanja | CIHE240553 | User identity model + biometric data design |
| Suman | CIHE240590 | Front-end login flow + routing + API client |
| Erum | CIHE250268 | Role dashboards + UI integration |
| Aditi | CIHE240497 | Environment, documentation, Git workflow |

---

### Irfan Ali — CIHE240571 (backend authentication core)

**What this role means:** You own how the system proves “this request belongs to a logged-in user” and how passwords are protected at rest. This is the security backbone for every screen and API call later in the project.

**Typical activities this week (for your report narrative):**

- Implemented or reviewed **password hashing** so plain-text passwords are never stored (we use **bcrypt** in code).
- Implemented **JWT** creation after successful login and validation on protected routes.
- Exposed **`POST /auth/login`** and **`POST /auth/register`** (or equivalent) and tested them via Swagger (`/docs`) or a REST client.
- Documented how **`SECRET_KEY`** must be set for real deployments (environment variable / `.env`, not committed to Git).

**Evidence you can cite in the weekly report:**

- Screenshots of **Swagger UI** showing successful login/register responses, or of **HTTP 401** when the token is missing/invalid.
- Short description of the **token payload** (e.g. subject = email, role claim) and **token expiry** behaviour.
- Reference to backend files such as `backend/app/auth_core.py`, `backend/app/routers/auth.py`, `backend/app/config.py`.

**Learning outcomes to mention:** JWT structure, why hashing beats encryption for passwords, basic API security hygiene.

**Coordination:** Works closely with **Samanja** (user fields must match what auth expects) and with **Suman** (login request/response shape must match the front-end).

---

### Samanja — CIHE240553 (identity model + biometric authentication data)

**What this role means:** You own the **data model** for users and how **biometric-related data** is represented in the database and API. The goal is to store **only non-reversible derived data** (e.g. a hash of a template blob), not raw fingerprint/face images.

**Typical activities this week (for your report narrative):**

- Defined or reviewed the **`User`** table: email, name, **role** (`admin` / `member` / `staff`), password hash, timestamps.
- Designed **biometric fields**: e.g. `biometric_template_hash`, optional enrollment timestamp and notes — aligned with privacy best practice (no raw biometrics in DB).
- Specified or tested **`POST /auth/biometric/enroll`** and **`GET /auth/biometric/status`** (request body, responses, errors).
- Explained in the report **why** we hash templates and what would change in production (hardware SDK, WebAuthn/FIDO2, etc.).

**Evidence you can cite in the weekly report:**

- ERD-style bullet list or small diagram of **User** fields (can be pasted from `backend/app/models.py`).
- Example JSON for enroll/status from **Swagger** or API tests.
- One paragraph on **threat/privacy rationale**: stolen DB should not reveal usable biometric samples.

**Learning outcomes to mention:** ORM modelling (SQLAlchemy), enum roles, separation of authentication factors (password vs biometric template).

**Coordination:** Aligns with **Irfan** on how `User` links to JWT claims; with **Erum** on what the Member UI displays after enroll.

---

### Suman — CIHE240590 (front-end authentication shell)

**What this role means:** You own the **first experience** of the app: sign-in, sign-up, and sending credentials/tokens to the server. You also wire **navigation** so each role lands in the correct area after login.

**Typical activities this week (for your report narrative):**

- Built **Login** and **Register** flows (tabs or separate views) with validation (e.g. minimum password length).
- Implemented **token storage** (e.g. `localStorage`) and **automatic attachment** of `Authorization: Bearer …` on API calls.
- Centralised HTTP calls in a small **API helper** (`frontend/src/api.js`) and used **React context** for session state (`AuthContext`).
- Configured **routes** so unauthenticated users go to `/login` and authenticated users redirect to `/admin`, `/member`, or `/staff` by role.

**Evidence you can cite in the weekly report:**

- Screenshots of **Login/Register** UI and of **network tab** showing `POST /auth/login` and subsequent `GET /auth/me` with bearer token.
- Short explanation of **protected routing** (what happens if a Member tries to open `/admin`).
- File references: `frontend/src/pages/LoginPage.jsx`, `frontend/src/auth/AuthContext.jsx`, `frontend/src/App.jsx`, `frontend/src/api.js`.

**Learning outcomes to mention:** SPA auth patterns, CORS/proxy in dev (`vite` proxy to API), separation of UI state vs server state.

**Coordination:** Pairs with **Erum** on shared layout/props; with **Irfan** if API response shapes change.

---

### Erum — CIHE250268 (role dashboards + integration)

**What this role means:** You own the **role-specific screens** after login: distinct **Admin**, **Member**, and **Staff** experiences, plus polishing layout and calling the correct backend endpoints from those pages.

**Typical activities this week (for your report narrative):**

- Implemented **three dashboards** (or home pages) that reflect each role’s purpose at a high level (even if content is still “Week 2 placeholder” text).
- Created a **shared layout** (sidebar/header, sign-out) for consistency across roles.
- On **Member** (or chosen role), integrated the **biometric demo**: button → generate or paste template → `POST /auth/biometric/enroll` → refresh status from `GET /auth/biometric/status`.
- Called **role-gated** endpoints such as `GET /portal/admin` (and member/staff equivalents) and displayed messages or errors clearly.

**Evidence you can cite in the weekly report:**

- Three screenshots: **Admin**, **Member**, **Staff** pages after login.
- Screenshot or log snippet showing **403** when the wrong role hits a portal endpoint (optional but strong).
- Member flow screenshot: before/after **biometric enroll** (status changes from “No” to “Yes”).
- Files: `frontend/src/pages/AdminPage.jsx`, `MemberPage.jsx`, `StaffPage.jsx`, `frontend/src/components/RoleLayout.jsx`.

**Learning outcomes to mention:** Role-based UI, consuming REST APIs from React, basic UX for errors/loading states.

**Coordination:** Builds on **Suman**’s auth shell; aligns with **Samanja** on biometric API semantics.

---

### Aditi — CIHE240497 (environment, documentation, version control)

**What this role means:** You make the project **reproducible** for the whole team: anyone can install dependencies, run backend and frontend, open notebooks, and follow the same Git habits. You also keep the **written record** (README, week plan, Git rules) that assessors expect in a weekly report package.

**Typical activities this week (for your report narrative):**

- Wrote or maintained **`README.md`**: prerequisites, exact commands for backend (`venv`, `pip`, `uvicorn`) and frontend (`npm install`, `npm run dev`), and where API docs live.
- Created **`docs/`** structure: e.g. `GIT_WORKFLOW.md`, `architecture.md`, this **`WEEK2_TEAM_TASKS.md`**, and a folder for future weekly notes (`docs/weeks/`).
- Verified **Jupyter**: kernel installs, `notebooks/01_environment_check.ipynb` runs for all team members (or documented troubleshooting).
- Coordinated **Git**: created remote repository (GitHub/GitLab), added collaborators, explained branch naming and PR flow; ensured `.gitignore` excludes `.env`, `node_modules`, `venv`.

**Evidence you can cite in the weekly report:**

- Link to **remote repository** and screenshot of **contributors** or first **merge to main**.
- Paste of **README “Quick start”** section (shows you documented the process).
- Checklist table: each teammate confirmed “I can run backend + frontend” (sign-off in report appendix).
- References: `README.md`, `docs/GIT_WORKFLOW.md`, `notebooks/01_environment_check.ipynb`.

**Learning outcomes to mention:** Technical writing, reproducible dev environments, collaborative Git workflows.

**Coordination:** Touches everyone; updates docs when **Irfan/Suman** change run ports or env vars.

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

## Suggested weekly report outline (copy per member)

Each person can mirror this structure (1–2 pages plus appendix):

1. **Objective** — One sentence: what Week 2 sprint goal your tasks supported.
2. **Tasks assigned** — Bullet list taken from your subsection above (Activities).
3. **Work completed** — Past-tense narrative: what you implemented, tested, or documented; mention PRs/commits if applicable.
4. **Results / evidence** — Screenshots, API responses, or file paths from “Evidence you can cite”.
5. **Issues & resolution** — e.g. dependency errors, CORS, Git conflicts, and how you fixed them (or what is still open).
6. **Collaboration** — Who you paired with and what you reviewed or handed off.
7. **Next week** — 2–3 concrete follow-ups tied to your role.

**Group report add-on:** meeting date, demo summary, and a table of “environment OK” sign-offs from all five members.

---

## Definition of done (Week 2)

- [ ] `README.md` lists team and run instructions.
- [ ] `docs/` contains workflow + this week’s plan.
- [ ] Backend starts with `uvicorn`; frontend with `npm run dev`.
- [ ] User can register, log in, and land on the correct role page.
- [ ] Biometric enrollment stores **only a hash** of the template blob (no raw image storage).
