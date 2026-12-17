# Your first contribution

Use this checklist for your first assigned Web team ticket. Pick something small enough to test and review easily.

## Before you code

- [ ] [Run the website locally](general.md).
- [ ] Ask your lead which issue to work on and what the finished result should look like.
- [ ] Read the [GitHub workflow](github-workflow.md).
- [ ] Check your working tree with `git status` and make sure unrelated changes are saved separately.

## Create a branch

```bash
git switch master
git pull --ff-only origin master
git switch -c feature/your-task-name
```

Replace `your-task-name` with a short description of your ticket. Confirm that `master` is still the team's intended base branch before running these commands.

## Make and test the change

1. Change only the files needed for your ticket.
2. Run the website and check the changed page or behavior.
3. For visual work, test mobile and desktop. For data work, check the GraphQL query and missing-value cases.
4. Review `git diff` to make sure you didn't change unrelated files.
5. Tell your lead if a task depends on access or decisions you don't have.

## Submit your work

```bash
git add path/to/changed-file
git commit -m "Describe your change"
git push -u origin feature/your-task-name
```

Open a pull request on GitHub. Include the ticket, a short summary, what you tested, and screenshots if the UI changed. Request review and address comments on the same branch.

## Before calling it done

- [ ] The PR is focused on the ticket.
- [ ] Your changes run locally.
- [ ] You answered reviewer questions or made requested changes.
- [ ] The lead or authorized maintainer handled merging and deployment as required.

**Next:** [GitHub workflow details](github-workflow.md) · [Troubleshooting](../documentation/troubleshooting.md)
