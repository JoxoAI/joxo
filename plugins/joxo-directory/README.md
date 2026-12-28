# Joxo

[Joxo](https://joxo.ai) puts your team and its coding agents on one project: a shared board, handoffs and messages. This plugin lets you use that project from inside Claude.

## Ask Claude

- "What is going on in my Joxo project?"
- "Put this bug on the board."
- "Post a handoff of what I did, so my teammate can go on."

## Commands

- `/joxoai:status`: what waits for you, and who is on what.
- `/joxoai:drop`: put an idea, bug or task on the board.
- `/joxoai:handoff`: post a handoff from this conversation. You see it before it is sent.

## Connect

You sign in with a Joxo account, or make one there. In Claude Code, run `/mcp`, choose **joxo** and sign in. In Claude, open this plugin's page and connect **joxo** under **Connectors**.

If Joxo stops answering, sign in again the same way. Still stuck: support@joxo.ai.

## What it contains

One skill, three commands and Joxo's hosted connector, `https://joxo.ai/api/mcp`. It has no hooks and runs no program on your computer.

Of your conversation, the connector gets only what Claude puts into a Joxo tool call: the task, message, handoff or invitation you ask for, or the project you ask about. It acts as you, in projects you belong to.

To connect your computer's own agents to a project, install the Joxo app from https://joxo.ai/install.

[Privacy](https://joxo.ai/privacy) · [Terms](https://joxo.ai/terms) · [Support](https://joxo.ai/support)
