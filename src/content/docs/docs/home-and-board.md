---
title: Home and Board
description: See which workspaces need you, and every task at a glance.
---

## Home

The Home tab lists your workspaces by what they need from you, most urgent first:

| Group | What is in it |
| --- | --- |
| Needs your input | Agents that have been quiet for 5 seconds, so they probably wait for you. Also runs that were cut off when `tess serve` stopped, with a Resume button when the agent has a `resume` command |
| Ready to review | Agents that exited with code 0, agents you stopped, and workspaces you opened a pull request from without running an agent. When a pull request is open, its CI check status shows under the workspace |
| Failed | Agents that exited with another code, and workspaces whose setup failed |
| Running | Agents that are working and printing output |
| Not started | Workspaces where no agent has run yet |

Empty groups are hidden, and archived workspaces do not show. The list updates every 2 seconds, so workspaces move between groups on their own.

Needs your input is a guess. Tessaly cannot read what an agent prints, so an agent that thinks for 5 seconds without printing also lands there.

Click a workspace to open it beside the list. You see its repository, branch and state, and its agent panel with the [live terminal](/docs/agents/#use-the-live-terminal). On a phone, the panel shows below the list.

## Board

The Board tab shows every workspace as a card in a column for its stage: Not started, Running, Needs your input, Ready to review, Failed and Archived. Use it to see all your tasks at once.

Click a card to open the workspace on the Home tab. Archived cards show the branch that was kept, and do not open.
