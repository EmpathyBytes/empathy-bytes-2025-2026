# Maintaining Web documentation

This page explains how to avoid recreating the Google Drive problem: multiple semester copies that all appear to be current.

## One maintained page per topic

1. Look for an existing page in [the hub](../README.md) before creating another.
2. Put task-oriented steps in [`onboarding/`](../onboarding/README.md); deeper explanation and reference in [`documentation/`](README.md).
3. When a procedure changes, **edit its existing canonical page** and review incoming links. Do not add a new semester-named version of it.
4. Keep unique historical discoveries under [`archive/`](../archive/README.md), labeled with year, source and verification status.
5. Include a clear owner/reviewer and date when verifying sensitive operational instructions.

## Suggested page header

```markdown
# Topic title

> Status: Current / Needs verification / Historical
> Last verified: YYYY-MM-DD or Not yet verified
> Verified against: commit or branch name (if applicable)
> Owner/reviewer: Web lead or designated maintainer
```

Use **Current** only after an owner checks the real repository or service. For a migrated Google Doc, add a **Source** link at the end, and explain significant modifications rather than presenting a rewrite as a verbatim transcript.

## Documentation PR checklist

- [ ] Is this Web-related and appropriate for the target repository's visibility?
- [ ] Is there exactly one canonical current page for this topic?
- [ ] Are commands, filenames, URLs and UI labels tested where feasible?
- [ ] Are screenshots accessible, reasonably sized, and accompanied by written explanations?
- [ ] Do internal Markdown links resolve from the file's location?
- [ ] Are time-sensitive claims marked with a verification date?
- [ ] Is historical research described as a finding or proposal, not a deployed feature?
- [ ] Have secret values, access links, personal names, and internal admin endpoints been removed?

## Handling source links and assets

- Use a **relative link** for a Markdown page in this repo and a normal link for an authorized external reference.
- If a Drive source is restricted or personally identifying, preserve its identity in an **internal migration inventory**; avoid linking it from public documentation.
- Do not bulk commit PDF slide decks, recordings, or high-resolution images. Retain them in approved storage and document their purpose.
- Keep a replacement pointer when archiving superseded instructions; never use archive documents to override maintained guides.

## When older and newer sources disagree

1. Verify the current repo's `package.json` and relevant implementation.
2. Check the team's approved Drupal/Plesk/Figma configuration with an authorized maintainer.
3. Update the single canonical guide with the verified answer.
4. Document the older behavior only as historical context.

The migration audit and ticket plan in the downloadable review package are **internal/review-only**; they are not part of the publishable `/docs` tree.
