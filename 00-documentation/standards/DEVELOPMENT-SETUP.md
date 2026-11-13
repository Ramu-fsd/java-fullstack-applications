# Development Environment Setup

**Author:** Rama Boya | [GitHub](https://github.com/ramu-fsd) | [LinkedIn](https://www.linkedin.com/in/ramuboya)

This guide defines a repeatable local setup. Individual projects must document exact tested versions and commands.

## Core tools

| Tool | Purpose |
|---|---|
| Git | Source control |
| JDK 21 | Java development |
| Maven Wrapper | Reproducible backend builds |
| Node.js LTS | React/Angular tooling |
| npm | Frontend package management |
| Docker Desktop | Local containers |
| PostgreSQL | Default relational database |
| IDE/editor | IntelliJ IDEA, VS Code or equivalent |
| API client | Postman, Bruno or curl |
| Draw.io | Editable architecture diagrams |

## Verify installations

Run these commands in a terminal:

```bash
git --version
java -version
javac -version
mvn -version
node --version
npm --version
docker --version
docker compose version
```

Projects should prefer the Maven Wrapper (`./mvnw` or `mvnw.cmd`) and the lockfile-backed frontend install command (`npm ci`) over relying on globally installed build-tool versions.

## Configuration

- Copy `.env.example` to a local `.env` when the project requires it.
- Populate local values yourself; never commit `.env`.
- Use separate profiles/configuration for local, test and deployment environments.
- Do not put secrets in React or Angular environment files that are bundled into browser assets.
- Use local-only credentials with least privilege.

## Typical startup sequence

1. Read the project's README and prerequisites.
2. Start dependencies using the documented Docker Compose file, if provided.
3. Apply database migrations.
4. Start the backend using the project's wrapper command.
5. Start the frontend using the package scripts.
6. Run health checks and automated tests.

## Reproducibility requirements

A project is not considered setup-complete until a clean checkout can be built using documented steps. Record tested OS/runtime versions and any platform-specific differences. Keep scripts safe, explain what they do and avoid destructive defaults.
