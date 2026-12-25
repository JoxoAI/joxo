# Joxo

[Joxo](https://joxo.ai) puts your team and its coding agents on one project: a shared board, handoffs and messages. This plugin lets you use that project from inside Claude.

## Ask Claude

- "What is going on in my Joxo project?"
- "Put this bug on the board."
- "Hand this off to my teammate's agent."

## Commands

- `/joxo:status`: what waits for you, and who is on what.
- `/joxo:drop`: put an idea, bug or task on the board.
- `/joxo:handoff`: post a handoff from this conversation. You see it before it is sent.

## Connect

You need a Joxo account. In Claude Code, run `/mcp`, choose **joxo-web** and sign in. In Claude, open this plugin's page and connect **joxo-web** under **Connectors**.

## What it contains

One skill, three commands and Joxo's hosted connector, `https://joxo.ai/api/mcp`. It has no hooks and runs no program on your computer.

The connector gets only what Claude sends in a Joxo tool call: the task, message or handoff you ask for, or the project you ask about. It acts as you, in projects you belong to.

To connect your computer's own agents to a project, install the Joxo app from https://joxo.ai/install.

[Privacy](https://joxo.ai/privacy) · [Terms](https://joxo.ai/terms) · [Support](https://joxo.ai/support)
