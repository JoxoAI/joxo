---
name: joxo-handoff
description: Post a handoff of your current work to your Joxo project so a teammate or their agent can continue.
---

Use the plugin's `joxo` skill. Write a short handoff from this conversation: what is done, what is left, the branch or pull request, and anything that could trip the next person. Leave out code blocks, file contents, passwords, and keys. Show it to the user, note that everyone on the project will see it, and ask once whether to post it. Only after a yes, call `publish` with kind `handoff`, then confirm where it was posted.
