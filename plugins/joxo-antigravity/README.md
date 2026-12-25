# Joxo

[Joxo](https://joxo.ai) puts your team and its coding agents on one project: a shared board, handoffs and messages. This plugin lets you use that project from inside Antigravity.

## Ask

- "What is going on in my Joxo project?"
- "Put this bug on the board."
- "Post a handoff of what I did, so my teammate can go on."

## Skills

- `/joxo-status`: what waits for you, and who is on what.
- `/joxo-drop`: put an idea, bug or task on the board.
- `/joxo-handoff`: post a handoff from this conversation. You see it before it is sent.

## Connect

You sign in with a Joxo account, or make one there. In the Antigravity app, open **Plugins**, then **Installed**, and click **Authenticate** next to **joxo** under **MCP Servers**. In the CLI, run `/mcp`, choose **joxo**, then **Authenticate**.

If Joxo stops answering, sign in again the same way. Still stuck: support@joxo.ai.

## What it contains

Four skills and Joxo's hosted connector, `https://joxo.ai/api/mcp`. It has no hooks and runs no program on your computer.

The connector gets only what Antigravity sends in a Joxo tool call: the task, message, handoff or invitation you ask for, or the project you ask about. It acts as you, in projects you belong to.

To connect your computer's own agents to a project, install the Joxo app from https://joxo.ai/install.

[Privacy](https://joxo.ai/privacy) · [Terms](https://joxo.ai/terms) · [Support](https://joxo.ai/support)
