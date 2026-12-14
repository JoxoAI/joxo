---
description: Report a problem with Joxo to the Joxo team. You see the report first and nothing is sent until you say yes.
argument-hint: what went wrong
---
Report a Joxo problem for your person with the `report_problem` tool. If it is not in your tool list, call `joxo_more` with `team` first.
1. Call `report_problem` with `what` set to a plain summary of what follows, in the person's words. If nothing follows, ask in one line what went wrong, then call it.
2. Show the person the report it returns, as it is, and ask once: "Send this to the Joxo team?"
3. Only if they say yes, call `report_problem` again with `send: true` and the `preview_id` it gave. Then say the line it answered.
If they say no, drop it. If the tool says reports are off or this computer is not connected, say that and stop. If you have no `report_problem` tool, say: "Reporting isn't available in this session; run `joxo report` in a terminal."
Never put code, prompts, messages, file paths or credentials in `what`.

$ARGUMENTS
