# Contributing to Web docs

These rules keep the new GitHub documentation navigable and prevent the same duplication that accumulated across semester Google Drive indexes.

## Where does a document go?

| If the content is… | Put it in… |
|---|---|
| A task a new contributor performs | `docs/onboarding/` |
| A current technical reference or team standard | `docs/documentation/` |
| Superseded instructions or dated historical findings | `docs/archive/` (or link to access-controlled Drive history) |
| An approved Web notebook/template | `docs/notebooks/` |

**Do not invent a fifth top-level category** for individual semester notes; classify them within the four agreed groups.

## Make a docs change

1. Find the existing page that owns the subject; edit it instead of creating a duplicate.
2. Add clear headings, runnable examples, and links relative to `docs/`.
3. State which repository branch/environment the commands were tested against.
4. Add the date/owner for operational procedures.
5. Move old instructions to the archive or link to the original if it must remain access-controlled.
6. Inspect the GitHub Markdown preview and validate every changed link.
7. Have a Web team reviewer check correctness; include a technical approver for Drupal admin/deployment instructions.

## Safety and provenance

- Never copy account information, access tokens, passwords, invitation URLs, privileged webhook links or personal contracts into Git.
- Prefer short source attributions or internal review-only audit IDs over links that assume public Drive access.
- Do not represent historical experiments (such as deployment webhook research) as current production systems.
- Keep any source files in Drive until migration has been reviewed and approved.

## Archive entry format

```markdown
# Title — legacy

Status: ARCHIVED / NOT FOR CURRENT SETUP
Original date/semester: ...
Why archived: ...
Current replacement: ...
Original Drive reference: internal/review-only location
Notes: ...
```

## PR checklist

- [ ] Only Web-related material changed.
- [ ] Exactly one current source of truth for each topic.
- [ ] New files linked from a directory README.
- [ ] All relative Markdown links work.
- [ ] Code snippets are accurate or clearly marked illustrative.
- [ ] Privileged, personal and confidential material excluded.
- [ ] Team lead reviewed any deployment or admin procedures.
