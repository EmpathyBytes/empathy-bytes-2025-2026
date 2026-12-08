# GitHub workflow and pull-request reviews

> **Source:** Google Drive *GitHub Guide* and General Web Onboarding, corrected where old wording conflated commits, pushes and merges. The repository publicly showed `master` as its default branch on December 1, 2026; verify the chosen base on each PR and confirm review policy with the Web lead.

## Before starting a ticket

1. Open the ticket and identify **what should change**, what should not, and what counts as done.
2. Check your working tree with `git status` so unrelated work is not swept into the PR.
3. Switch to the team's integration branch (`master` in many historical guides) and update it.
4. Create a **descriptive feature branch**, such as `docs/web-onboarding`. Avoid working on a different ticket's branch.

```bash
git switch master
git pull origin master
git switch -c docs/web-onboarding
```

If the team uses `main`, substitute that branch name. `git switch` creates or selects **local** branches; creating a branch does not publish it.

## Make and publish changes

```bash
git status
git add docs/onboarding/general.md
git diff --cached
git commit -m "docs: update Web onboarding setup"
git push -u origin docs/web-onboarding
```

- **Stage** selects the files/changes that will be part of a commit. Staging specific files is safer than `git add .` when you have unrelated work.
- **Commit** records a snapshot in your current local branch. It does **not** update GitHub on its own.
- **Push** publishes that branch and its commits to GitHub. It does **not** update `master`.
- **Pull request** proposes merging the branch into the target branch. A PR is not merged until an authorized reviewer/maintainer completes the merge.

## Create a PR

1. Open the repository's **Pull requests** tab and select **New pull request** (or use GitHub's branch banner).
2. Confirm **base** is the intended integration branch and **compare** is your feature branch.
3. Follow the repository's PR template. Include the ticket, changed files, screenshots if applicable, and **testing performed**.
4. Request the appropriate reviewers and respond to their comments.
5. Push follow-up commits to the **same branch**; the existing PR updates automatically.

## Review a teammate's PR

The original GitHub Guide asks reviewers to inspect the **Files changed** tab, check out the proposed branch, run the site, and comment on actual regressions rather than unrelated bugs. A practical flow:

1. Read the PR description and ticket acceptance criteria.
2. Inspect changed files for scope, correctness, accessibility and unintended dependency changes.
3. If necessary, check out the PR branch locally and run `npm ci` / `npm run develop` on a clean working tree.
4. Leave specific, actionable comments; distinguish a pre-existing problem from a change introduced by the PR.
5. Approve, request changes, or comment according to team policy. The Drive guide describes **two approvals**, but the active branch-protection requirement must be verified.

## Merge conflicts

Conflicts arise when both branches modify overlapping content. Read each conflicting section and decide the intended final code; don't automatically choose one side. Re-run relevant checks and preview the site before marking a conflict resolved. Ask the author or lead when two changes are independently important.

## Documentation-only PR review

- Markdown renders on GitHub.
- Relative links point to files that exist on the proposed branch.
- Current and archived materials are clearly distinguished.
- No secrets, private tokens, admin URLs, or personal data appear in the diff.
- Setup commands match the current repository; unverified deployment steps are explicitly labeled.
- The PR is limited to one sub-ticket where possible.
