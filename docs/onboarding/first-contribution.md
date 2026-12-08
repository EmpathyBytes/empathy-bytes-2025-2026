# First contribution: from setup to a reviewed PR

> Status: Migration draft; confirm target branch, review policy and any required team training with the current lead.

This checklist provides a practical route through the Web documentation without requiring production Drupal or deployment permissions.

## Prepare

- [ ] Request access to the correct Web GitHub repository and team communication channels.
- [ ] Complete [local setup](general.md) and confirm at least one page renders.
- [ ] Read the [GitHub workflow](github-workflow.md) so you understand **local commits**, **remote pushes**, and **PR merges**.
- [ ] Choose one small assigned issue; note its acceptance criteria and any design references.

## Implement

1. Start a branch from the current integration branch and give it a task-specific name.
2. Keep the diff limited to the issue; do not include unrelated fixes or generated build artifacts.
3. Run the relevant local tests and view the site at desktop and mobile widths for visual work.
4. For Drupal data work, test safely with approved access and inspect the local GraphQL schema before assuming a field exists.
5. Review your staged diff and make a descriptive commit.

## Submit and review

1. Push your feature branch and open a PR **against the team's agreed base branch**.
2. Describe the change, issue, testing performed, and any screenshots useful to reviewers.
3. Address reviewer feedback on the **same branch**, then push new commits. The PR updates automatically.
4. Do not self-authorize deployment, schema edits, privileged permissions or merging when policy requires lead approval.
5. When approved/merged, update the local integration branch before your next ticket.

## Example PR description

```markdown
## Summary
- What changed and why

## Related issue
- Issue: <link>

## Testing
- [ ] Local Gatsby development server
- [ ] Desktop/mobile inspection (if UI changed)
- [ ] Docs links or GraphQL checks (if relevant)

## Notes for reviewers
- Remaining assumptions or approvals required
```

**Next:** [Frontend orientation](frontend.md) · [Backend orientation](backend.md) · [Troubleshooting](../documentation/troubleshooting.md)
