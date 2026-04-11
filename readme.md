<div align="center">

<h1>goodtogo ✅</h1>

<p>Zero-config dev environment readiness checker.</p>

<p>
  <img src="https://img.shields.io/badge/version-0.1.0-4ade80?style=flat-square&labelColor=111111" alt="version">
  <img src="https://img.shields.io/badge/node-%3E%3D18-4ade80?style=flat-square&labelColor=111111&logo=node.js&logoColor=4ade80" alt="node">
  <img src="https://img.shields.io/badge/license-MIT-4ade80?style=flat-square&labelColor=111111" alt="license">
  <img src="https://img.shields.io/badge/zero-dependencies-4ade80?style=flat-square&labelColor=111111" alt="zero deps">
</p>
<br>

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

<br>

## 🤔 why

You clone a repo. You run `npm run dev`. It crashes. You spend 20 minutes figuring out that Redis isn't running, a `.env` key is missing, and your Node version is wrong.

**goodtogo** catches all of that in one shot, before you even start.

<br>

## 📦 install

```bash
npm install -g goodtogo
```

or run without installing:

```bash
npx goodtogo
```

<br>

## 🔍 what gets checked

| file | what's verified |
|---|---|
| 📄 `.env.example` | required env vars are present and non-empty in `.env` / `process.env` |
| 🐳 `docker-compose.yml` | host ports are occupied — services are actually running |
| 📦 `package.json` | installed node/npm version satisfies the `engines` field |
| 🐋 `Dockerfile` | runtime versions (node, go, python, java) match what's installed |

<br>

## ⚙️ how it works

`goodtogo` walks up from your current directory to find the project root, scans for known config files, and runs all checks in parallel. No config file needed — zero setup.

```
detect project root
  └── scan config files
        ├── .env.example   →  EnvCheck
        ├── docker-compose →  PortCheck
        ├── package.json   →  RuntimeCheck
        └── Dockerfile     →  RuntimeCheck

  all checks run in parallel via Promise.allSettled()
  results → pretty reporter / --json / --ci exit code
```

<br>

## 🚩 flags

| flag | description |
|---|---|
| `--ci` | exit `1` on any failure — for GitHub Actions, Makefile, pre-commit hooks |
| `--json`, `-j` | machine-readable JSON output, pipe into other tools |
| `--verbose`, `-v` | show detail on passing checks too, not just failures |
| `--version`, `-V` | print the installed version |
| `--help`, `-h` | show help |

<br>


### json output for 🤖

```bash
goodtogo --json
```

```json
{
  "summary": {
    "passed": 3,
    "failed": 2,
    "warned": 1
  },
  "results": [
    { "label": "node runtime", "status": "pass", "detail": "v20.11.0 satisfies >=18" },
    { "label": "port 5432", "status": "pass", "detail": "port is occupied — service is up" },
    { "label": "JWT_SECRET", "status": "fail", "detail": "not set in .env or environment", "fix": "Add JWT_SECRET=... to your .env file" }
  ]
}
```

<br>

## 🗺️ coming in v0.2.0

- [ ] 🐳 service check — verify containers are running via `docker ps`
- [ ] 📋 makefile target detection
- [ ] 🔧 `--fix` flag — attempt to auto-fix common issues
- [ ] 👀 watch mode — re-run checks on file change

<br>

## 🤝 contributing

PRs welcome. Open an issue first for anything beyond small fixes.

```bash
git clone https://github.com/yetanotheraryan/goodtogo
cd goodtogo
npm install
npm run build
node bin/cli.js
```

<br>

## 📄 license

MIT © [yetanotheraryan](https://github.com/yetanotheraryan)

---

<div align="center">
<sub>if this saved you time, consider giving it a ⭐</sub>
</div>