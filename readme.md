# goodtogo

> Zero-config dev environment readiness checker.

Scans your project's config files and verifies that all required services are running, ports are available, environment variables are set, and correct runtime versions are installed — before you waste time hitting cryptic errors.

## Install

```bash
npm install -g goodtogo
```

Or run directly:

```bash
npx goodtogo
```

## Coming Soon

- Auto-detect requirements from `docker-compose.yml`, `.env.example`, `package.json`, `Dockerfile`, `Makefile`
- Verify running services (Postgres, Redis, MongoDB, etc.)
- Check port availability
- Validate environment variables
- Runtime version checks (Node, Go, Python, etc.)

## License

MIT