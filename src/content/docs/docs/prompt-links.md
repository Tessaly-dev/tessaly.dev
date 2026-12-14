---
title: Prompt links
description: Open Tessaly with a task already written, from a link in a README, an issue or your notes.
since: v0.4.0
---

A prompt link opens the **New workspace** page with the task already written. Put one in a README, an issue template, a runbook or your own notes, so a task you start often is one click away.

A prompt link never starts anything. It fills in the form, and you read it and select **Create and start agent** yourself.

## Write a prompt link

Start with the address you open Tessaly on, then add the task and, if you like, the repository, agent and base branch:

```
http://localhost:7777/?task=Update+the+dependencies+and+fix+what+breaks&repo=app&agent=claude&base=main
```

| Key | What it sets | Needed |
| --- | --- | --- |
| `task` | The agent's first prompt. Up to 8,000 characters. | Yes, or `repo` |
| `repo` | The repository, by the name it has on the **Repositories** page. | No |
| `agent` | The agent, by its name in **Settings**. | No |
| `base` | The branch to start from, such as `main` or `origin/release`. | No |

Encode the task as part of a URL: spaces become `+` or `%20`, and a new line becomes `%0A`. Most languages do this for you, such as `encodeURIComponent` in JavaScript or `urllib.parse.quote` in Python.

If you reach Tessaly through a tunnel or a proxy, use that address instead of `http://localhost:7777`. See [Remote access](/docs/remote-access/).

## Open a prompt link

1. Open the link. If you are signed out, sign in first, and the task waits for you.
2. Tessaly shows **New workspace** with the task filled in and a note that it came from a link.
3. Read the task. Change anything you want: the task, repository, agent, base branch or name.
4. Select **Create and start agent**, or **Create without starting**.

If the link names a repository, agent or branch you do not have, the note says so, and the form keeps your usual choice. Leave the page and the draft is gone. Tessaly also takes the task out of the address bar, so a reload does not fill it in again.

## Stay safe with links from other people

Anyone can write a prompt link, so treat a link from someone else like a script you found online. A task can ask the agent to do something you do not want, such as send your code somewhere or delete files.

Tessaly limits what a link can do:

- It only fills in the form. Nothing is created and no agent starts until you press a button.
- The task shows as plain text. Hidden control characters and characters that flip the direction of text are taken out, so what you read is what the agent gets.
- It can only pick a repository, agent or branch you already have. It cannot add a repository or set up an agent.
