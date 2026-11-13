# Git Workflow

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

## Branch model

Use a lightweight trunk-based workflow for this portfolio:

- `main`: stable, reviewable code
- `feature/<short-description>`: application features
- `fix/<short-description>`: defect fixes
- `docs/<short-description>`: documentation-only changes
- `chore/<short-description>`: tooling, dependencies and maintenance

Create short-lived branches and merge them into `main` after tests pass. Avoid long-lived `develop` branches unless a project explicitly needs release management.

## Commit convention

Use Conventional Commits:

```text
feat: add employee search and pagination
fix: prevent duplicate payment submission
docs: document local development setup
test: add transfer service integration tests
refactor: extract order pricing policy
build: upgrade frontend dependencies
ci: add backend test workflow
chore: update editor configuration
```

A commit should represent one coherent change. Prefer imperative, concise subjects.

## Typical workflow

```bash
git status
git switch main
git pull --ff-only
git switch -c feature/employee-search

# Make changes and run relevant tests
git status
git diff
git add .
git commit -m "feat: add employee search and pagination"
git push -u origin feature/employee-search
```

Open a pull request and merge after review and checks pass.

## Pull request checklist

- [ ] Purpose and scope are clear
- [ ] Tests pass locally and in CI
- [ ] No secrets or generated build artifacts are included
- [ ] API/database changes are documented
- [ ] Screenshots added for meaningful UI changes
- [ ] Breaking changes and migration steps are described
- [ ] README and diagrams updated where needed

## Repository hygiene

- Keep one Git repository at `D:\MY-DEVELOPMENT\06-fullstack-applications`.
- Do not initialize nested Git repositories inside category or project folders.
- Commit source, configuration examples, documentation and migration scripts.
- Ignore build output, dependency directories, IDE state, local environment files and secrets.
- Never force-push shared branches unless the repository owner has explicitly chosen that policy.
