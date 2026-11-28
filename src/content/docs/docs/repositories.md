---
title: Repositories
description: Add the git repositories you want agents to work on.
---

Tessaly works on git repositories you add. Adding a repository only records its path. Tessaly does not change any files in it.

## Add a repository

1. Open the Repositories tab.
2. Type the absolute path of the repository's top folder, such as `/home/you/code/app`.
3. Select Add repository.

The path must be the top folder of a git work tree. A subfolder or a bare repository does not work. Tessaly names the repository after its folder. If the name is taken, it adds `-2`, `-3` and so on.

The repository needs at least one commit before you can create a [workspace](/docs/workspaces/) in it.

## Remove a repository

Select Remove next to it. This deletes Tessaly's record only. Your files and git history stay as they are.

You cannot remove a repository that has workspaces, including archived ones.
