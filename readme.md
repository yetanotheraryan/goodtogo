<div align="center">

# goodtogo

**Zero-config dev environment readiness checker. Scans your project and verifies services, ports, env vars, and runtime versions before you hit cryptic errors.**

<div>

![NPM Version](https://img.shields.io/npm/v/goodtogo?style=flat-square&color=CB3837&label=npm)
![GitHub package.json version](https://img.shields.io/github/package-json/v/yetanotheraryan/goodtogo?style=flat-square&color=0f172a&label=version)
![GitHub Repo stars](https://img.shields.io/github/stars/yetanotheraryan/goodtogo?style=flat-square&color=cf0000)
![GitHub last commit](https://img.shields.io/github/last-commit/yetanotheraryan/goodtogo?style=flat-square&color=6366f1)
![GitHub contributors](https://img.shields.io/github/contributors/yetanotheraryan/goodtogo?style=flat-square&color=0ea5e9)
![GitHub forks](https://img.shields.io/github/forks/yetanotheraryan/goodtogo?style=flat-square&color=8b5cf6)
![GitHub License](https://img.shields.io/github/license/yetanotheraryan/goodtogo?style=flat-square&color=22c55e)

</div>

</div>


```
$ npx goodtogo

  goodtogo

  ✓ node runtime      — v20.11.0 satisfies >=18
  ✓ port 5432         — port is occupied, service is up
  ✗ port 6379         — nothing is listening on this port
    → Run: docker compose up -d redis
  ✓ DATABASE_URL      — set
  ✗ JWT_SECRET        — not set in .env or environment
    → Add JWT_SECRET=... to your .env file
  ⚠ REDIS_URL         — set but empty
    → Set a value for REDIS_URL in your .env file

  3 passed · 2 failed · 1 warning
```

## install

```bash
npm install -g goodtogo
```

or run without installing:

```bash
npx goodtogo
```

## what gets checked

| file | what's verified |
|---|---|
| `.env.example` | required env vars present and non-empty in `.env` / `process.env` |
| `docker-compose.yml` | host ports occupied — services are running |
| `package.json` | node/npm version satisfies the `engines` field |
| `Dockerfile` | runtime versions (node, go, python, java) match what's installed |

No config file needed. `goodtogo` auto-detects what your project has and runs only the relevant checks.

## flags

```
--ci           exit 1 on any failure
--json, -j     machine-readable JSON output
--verbose, -v  show detail on passing checks
--version, -V  print version
--help, -h     show help
```

### json output for AI Agents or Bots

```bash
goodtogo --json
```

```json
{
  "summary": { "passed": 3, "failed": 2, "warned": 1 },
  "results": [
    { "label": "node runtime", "status": "pass", "detail": "v20.11.0 satisfies >=18" },
    { "label": "JWT_SECRET", "status": "fail", "detail": "not set in .env or environment", "fix": "Add JWT_SECRET=... to your .env file" }
  ]
}
```

## requirements

- Node.js `>=18`
- Zero runtime dependencies

## contributing

PRs welcome. Open an issue first for anything beyond small fixes.

```bash
git clone https://github.com/yetanotheraryan/goodtogo
cd goodtogo
npm install
npm run build
node bin/cli.js
```

## license

MIT © [yetanotheraryan](https://github.com/yetanotheraryan)