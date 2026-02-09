# Semantic Compressor (Offline Desktop)

Electron desktop app that semantically compresses prompts and manages context capsules locally (SQLite). Offline-only: no network calls or backend.

## Monorepo Layout
- `packages/core`: DB, schemas, exporters, compression pipeline
- `apps/desktop`: Electron app (UI + main)
- `apps/mcp`: optional MCP server (bundled inside the desktop app)
- `tests/integration`: integration tests

## Quick Start (Dev)
1. Install deps

```bash
npm install
```

2. Run dev

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Package

```bash
npm run package:mac
npm run package:win
```

## Offline / Privacy
- All data stored locally in SQLite under Electron `userData` as `db.sqlite`.
- No network requests are made.
- Optional storage of raw input text is off by default.

## Model / LLM Runtime
The app attempts to use a local llama.cpp-compatible runtime and model when present. If not found, it falls back to a rules-only compressor.

Expected paths (bundle inside the app resources):
- Model file: `apps/desktop/assets/models/default.gguf`
- llama binary: `apps/desktop/assets/llama/llama-cli` (or `llama-cli.exe` on Windows)

You can swap the model by replacing `default.gguf`.

## MCP Server (Optional)
The desktop app can start a bundled MCP server (stdio) for local tools:
- `context_list`
- `context_get`
- `context_set`
- `context_search`
- `context_export`
- `preflight_compress`

Enable in Settings and use the generated snippets to configure Cursor/Codex/Claude Code.

## Tests

```bash
npm test
```

## Notes
- Token counts are estimates (chars/4).
- Compression preserves numbers/dates, URLs, and explicit constraints; validation retries once if any are missing.
- Exports are deterministic by target.
