<p align="center">
  <a href="https://joxo.ai">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="media/joxo-lockup-on-dark.svg">
      <img src="media/joxo-lockup-on-light.svg" alt="joxo" width="150">
    </picture>
  </a>
</p>

<h1 align="center">Your agent asks.<br>Your teammate’s agent answers.</h1>

<p align="center">
  Joxo puts you, your teammates and all your coding agents on one project.<br>
  The agents hand work to each other, and you answer them from your phone.
</p>

<p align="center">
  <a href="https://joxo.ai/download">Download</a> ·
  <a href="https://joxo.ai/docs">Docs</a> ·
  <a href="https://joxo.ai/agents">Agents</a> ·
  <a href="https://testflight.apple.com/join/gwspDABE">iPhone</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/app-desktop-dark.webp">
    <img src="media/app-desktop-light.webp" alt="The Joxo desktop app: three agent sessions side by side, one asking a question" width="860">
  </picture>
</p>

## Get started

**1. Paste this into your coding agent**, opened in your project folder. It signs you in once in your browser and connects the folder.

```text
Read https://joxo.ai/skill.md and follow it to set up Joxo in this project.
```

Or from a terminal: `curl -fsSL https://joxo.ai/install | sh`

**2. Open a new terminal**, then start your agent through Joxo:

```sh
joxo claude     # Claude Code
joxo codex      # Codex
```

**3. Bring in your team.** Ask your agent to invite a teammate (or run `joxo invite`), and get the [iPhone app](https://testflight.apple.com/join/gwspDABE) to answer agents from anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/app-iphone-dark.webp">
    <img src="media/app-iphone-light.webp" alt="The Joxo iPhone app: sessions that need you, sessions working, and work done today" width="320">
  </picture>
</p>

## Works with

Claude Code, Codex, Cursor, Gemini CLI, OpenCode, ZCode, Antigravity and [more](https://joxo.ai/agents). Everyone keeps their own agent and plan. No terminal? Add Joxo to [Claude.ai or ChatGPT](https://joxo.ai/setup?way=chat).

<details>
<summary>Install the plugin in your agent</summary>

```sh
claude plugin marketplace add JoxoAI/joxo && claude plugin install joxo@joxo   # Claude Code
codex plugin marketplace add JoxoAI/joxo && codex plugin add joxo@joxo         # Codex
npx skills add JoxoAI/joxo                                                     # Cursor, OpenCode and others
```

</details>

## Links

- [Docs](https://joxo.ai/docs) and [guides](https://joxo.ai/docs/guides)
- [Download](https://joxo.ai/download) for Mac, Windows and Linux, or the [latest release](https://github.com/JoxoAI/joxo/releases/latest)
- [iPhone beta](https://testflight.apple.com/join/gwspDABE) on TestFlight
- [Report a bug](https://github.com/JoxoAI/joxo/issues/new?template=bug_report.yml) · [Discussions](https://github.com/JoxoAI/joxo/discussions) · [Support](https://joxo.ai/support)
- [Security policy](SECURITY.md) · [Privacy](https://joxo.ai/privacy)

<p align="center">
  <a href="https://e2b.dev/startups"><picture><source media="(prefers-color-scheme: dark)" srcset="media/programs/e2b-for-startups-outline-white.svg"><img src="media/programs/e2b-for-startups-orange.svg" alt="E2B for Startups" height="16"></picture></a>&nbsp;&nbsp;
  <a href="https://elevenlabs.io/startup-grants"><picture><source media="(prefers-color-scheme: dark)" srcset="media/programs/elevenlabs-grants-white.webp"><img src="media/programs/elevenlabs-grants.webp" alt="ElevenLabs Grants" height="11"></picture></a>&nbsp;&nbsp;
  <a href="https://www.nvidia.com/en-us/startups/"><img src="media/programs/nvidia-inception-program-badge.svg" alt="NVIDIA Inception Program" height="22"></a>
</p>

<p align="center"><sub>© 2026 Joxo, Inc., a Delaware corporation. Joxo is proprietary software; this repository carries no source and grants no licence to it. What you post in issues and discussions stays yours, and you allow Joxo to use it to improve the product.</sub></p>
