# Headroom — LLM Context Compression

[Headroom](https://github.com/chopratejas/headroom) compresses tool outputs, logs,
files, and RAG chunks before they reach the LLM (60–95% fewer tokens, same answers).
It is wired into Claude Code for this project as an **MCP server** plus a local
**proxy**.

## What's configured

- **MCP server** (`headroom mcp serve`) — registered at user scope, so the
  `mcp__headroom__headroom_compress`, `_retrieve`, and `_stats` tools are available
  in every Claude Code session.
- **Proxy** (`http://127.0.0.1:8787`) — compresses large tool outputs before they
  hit the model. `.claude/settings.json` has a `SessionStart` hook that installs the
  package (idempotent) and starts the proxy if it isn't already running.

## Manual commands

```bash
# Install (Python 3.12)
python3.12 -m pip install --break-system-packages --ignore-installed PyJWT \
  "headroom-ai[mcp]" "httpx[http2]"

# Register the MCP server with Claude Code (user scope)
python3.12 -c "from headroom.cli.main import main; main()" mcp install --agent claude

# Start the proxy
python3.12 -c "from headroom.cli.main import main; main()" proxy --port 8787

# Check status / health
python3.12 -c "from headroom.cli.main import main; main()" mcp status
curl -s http://127.0.0.1:8787/health
claude mcp get headroom
```

## Automatic compression of all traffic

To route Claude Code's own traffic through the proxy (not just on-demand MCP calls),
launch with:

```bash
ANTHROPIC_BASE_URL=http://127.0.0.1:8787 claude
```

## Notes

- The PyPI package is `headroom-ai`, not `headroom` (that name belongs to an
  unrelated project). The CLI binary is `headroom`.
- Requires Python 3.12+ (the source uses 3.12 f-string syntax).
