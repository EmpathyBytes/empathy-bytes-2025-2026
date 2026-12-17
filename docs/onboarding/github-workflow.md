# Working with GitHub

Use a separate branch for each ticket. Your branch is where you work; a pull request is how the team reviews changes before they join `master`.

## Start a ticket

Make sure you don't have unrelated uncommitted changes. Then update your local copy of the team's base branch:

```bash
git status
git switch master
git pull --ff-only origin master
git switch -c feature/your-task-name
```

If your working tree isn't clean, commit or stash the relevant work first. Don't discard someone else's or your own changes just to switch branches.

## Commit and push

```bash
git status
git diff
git add path/to/file
git diff --cached
git commit -m "Explain what changed"
git push -u origin feature/your-task-name
```

A **commit** saves work locally; a **push** sends your branch to GitHub. Neither action merges it into `master`.

## Open your pull request

1. Open the repository's **Pull requests** tab.
2. Choose `master` (or the current team base) as the target and your feature branch as the comparison.
3. Fill in the PR template with the ticket, changes made, testing, and screenshots if useful.
4. Ask for the required reviewers and respond to their comments.
5. Push follow-up commits to the same branch. GitHub updates the existing PR automatically.

## Review a teammate's PR

Read the ticket and PR description. Check **Files changed**, look for unintended changes, and run the branch locally if needed. Leave specific comments about what needs to change. Follow the current team's approval rules before merging.

## If Git reports a conflict

Read both changes and decide how they should fit together. Don't automatically keep only one side. Run your checks again after resolving the conflict. Ask the author or lead if you're unsure.

For a complete first-task checklist, see [Your first contribution](first-contribution.md).
