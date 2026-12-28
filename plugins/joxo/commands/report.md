---
description: Report a problem with Joxo to the Joxo team. You see the report first and nothing is sent until you say yes.
argument-hint: what went wrong
---
Report a Joxo problem for your person with the `report_problem` tool. If it is not in your tool list, call `joxo_more` with `team` first.
1. Call `report_problem` with `what` set to a plain summary of what follows, in the person's words. If nothing follows, ask in one line what went wrong, then call it.
2. Show the person the report it returns, as it is, and ask once: "Send this to the Joxo team?"
3. Only if they say yes, call `report_problem` again with `send: true` and the `preview_id` it gave. Then say the line it answered.
If they say no, drop it. If it says reports are off, say that with the address it gives, and stop.
If you have no `report_problem` tool, or it says this computer is not connected, do the same yourself in the terminal, never asking your person to type: run `joxo report 'your summary'` (single quotes, none inside; `~/.local/bin/joxo` if `joxo` is not found), show the report it prints as it is and ask once. Only if they say yes, run the `--yes --preview` line it gives, which sends that very report. If it can't send, or there is no `joxo`, say: "You can write to support@joxo.ai."
Never put code, prompts, messages, file paths or credentials in `what`.

$ARGUMENTS
