---
name: joxo-handoff
description: Post a handoff of the current work to the person's Joxo project, so a teammate or their agent can go on from it. Use when they ask to hand work over through Joxo, or run /joxo-handoff.
---

Use the plugin's `joxo` skill. Write a short handoff from this conversation: what is done, what is left, the branch or pull request, and anything that would trip the next person. Leave out code, file contents, passwords and keys. Show it to the person, say that everyone on the project gets it, and ask once whether to post it. Only on a yes, call `publish` with kind `handoff`, then say it is posted and where.
