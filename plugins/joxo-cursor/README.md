# Joxo

[Joxo](https://joxo.ai) puts your team and its coding agents on one project: a shared board, handoffs, and team chat. This plugin connects Cursor to your Joxo projects through Joxo's hosted MCP server.

## Install

1. Open **Cursor Settings → Plugins** (or run `/add-plugin joxo` in chat).
2. Install **Joxo**.
3. Sign in with your Joxo account when prompted (or open **Settings → Tools & MCP** and click **Connect** next to **joxo**).

For local testing, copy or symlink this folder into `~/.cursor/plugins/local/joxo` and reload Cursor.

## Ask

- "What is going on in my Joxo project?"
- "Put this bug on the board."
- "Post a handoff of what I did so my teammate can continue."

## Commands

- `/joxo-status`: what waits for you, who is on what, and open tasks.
- `/joxo-drop`: put an idea, bug, or task on the board.
- `/joxo-handoff`: draft and post a handoff from this conversation (shown for confirmation before sending).

## MCP

```json
{
  "mcpServers": {
    "joxo": {
      "type": "http",
      "url": "https://joxo.ai/api/mcp"
    }
  }
}
```

Authentication uses OAuth 2.1 with PKCE — no API key to configure.

## What it contains

- One skill (`skills/joxo/SKILL.md`)
- One rule (`rules/joxo.mdc`, applied on demand)
- Three commands (`commands/joxo-status.md`, `commands/joxo-drop.md`, `commands/joxo-handoff.md`)
- Joxo's hosted MCP server configuration (`mcp.json` → `https://joxo.ai/api/mcp`)

It includes no hooks and runs no local binaries on your computer. Only the arguments sent in explicit Joxo tool calls reach `https://joxo.ai/api/mcp`, acting as your signed-in account in projects you belong to.

To connect your computer's own coding agents to Joxo, install the Joxo app from [joxo.ai/install](https://joxo.ai/install).

[Docs](https://joxo.ai/docs) · [Privacy](https://joxo.ai/privacy) · [Terms](https://joxo.ai/terms) · [Support](https://joxo.ai/support)
