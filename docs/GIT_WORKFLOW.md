# Version control workflow

## Repository

- **Primary remote:** Create a single team repository on your institution’s Git host (GitHub, GitLab, etc.) and add every member with **Developer/Maintainer** access as required by your course.
- **Default branch:** `main` — always deployable / demo-ready.
- **Feature branches:** `feature/<short-description>` (e.g. `feature/week2-login`).

## Daily practice

1. **Pull before you start:** `git checkout main && git pull`
2. **Branch per task:** `git checkout -b feature/your-task`
3. **Small commits:** One logical change per commit; message in imperative mood (`Add login form`, not `Added`).
4. **Open a merge request / pull request** into `main` for review (even if informal peer review).
5. **Resolve conflicts on your branch** after rebasing or merging `main`.

## Commit message convention

```
<type>: <short summary>

Optional body explaining why.
```

Types: `feat`, `fix`, `docs`, `chore`, `test`.

## Protected rules (recommended)

- Require PR before merging to `main`
- No force-push to `main`
- Keep secrets out of Git (use `.env` locally; never commit real keys)

## Initial setup (once per machine)

```bash
git clone <your-remote-url>
cd "Blockchain-Based Access Control System"
```

Then follow the root `README.md` for Python and Node setup.
