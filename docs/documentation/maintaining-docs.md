# Keeping the Wiki up to date

When something changes, update the existing guide instead of adding another semester's copy of the same instructions.

## Update a page

1. Find the relevant page from the [Wiki homepage](../README.md).
2. Check the current repository or ask the responsible team member before changing technical instructions.
3. Write the steps a teammate actually needs to follow. Include the expected result and common errors.
4. Update links from other pages if you've moved or renamed anything.
5. Preview the page and check that commands and links work.
6. Ask for a review when the instructions involve CMS administration, permissions, or deployment.

## Where things belong

- [Onboarding](../onboarding/README.md): setup and first-task instructions.
- [Documentation](README.md): technical guides for ongoing work.
- [Archive](../archive/README.md): older decisions and superseded materials.
- [Notebooks](../notebooks/README.md): approved Web-specific examples.

## Editing process

The current PR includes a script that generates the Wiki from Markdown files in `docs/`. **While that synchronization is active, edit the Markdown source in the main repository**, or your direct Wiki changes may be overwritten on the next publish.

If the team switches to editing pages directly in GitHub Wiki, retire the automatic sync first and update this section to describe the new process. Don't use both approaches without an agreed source of truth.

## Quick checklist

- [ ] A new member can follow the instructions without needing the original author.
- [ ] The guide uses current file names and commands.
- [ ] Links work.
- [ ] Historical material is clearly separated from current instructions.
- [ ] No passwords, access tokens, private links, or personal data are included.
