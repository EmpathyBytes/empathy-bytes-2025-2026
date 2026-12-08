# Deployment and publication — review required

> **NOT AN APPROVED PRODUCTION RUNBOOK.** The available *How to Deploy* document was last updated April 28, 2025. The current deployment authority, hosting target, automation, rollback steps and responsible maintainers have not been verified. The public repository `master` branch and its deploy script **have** been checked as of December 1, 2026.

## Historical deployment description

The Drive guide says that a maintainer would use the integration branch, run `npm run deploy`, and complete additional steps in **Plesk**. Another 2025 research document explores webhooks and GitHub-triggered deployment; that research explicitly does **not** establish a finished CI/CD system.

**Do not run historical deployment commands or copy webhook URLs into public documentation without approval.**

## Current GitHub code verification (December 1, 2026)

The [public `package.json`](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/package.json) defines:

```json
"deploy": "gatsby build --prefix-paths && gh-pages -d public"
```

The [public root README](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/README.md) references an older `empathy-bytes-2023` GitHub Pages address. The Google Drive guide describes a Plesk step. **These do not establish which endpoint is production or whether `npm run deploy` is the team-approved process today.** Do not run this script as part of onboarding.

## Proposed current runbook checklist (to complete with a lead)

1. Identify the production repository, integration branch and current release process.
2. Confirm build/test checks and who is allowed to merge or deploy.
3. Identify how changes to Drupal content trigger a Gatsby rebuild.
4. Document the **approved** deployment commands or CI/CD steps without exposing privileged endpoints.
5. Define a verification checklist: page load, a Drupal-backed page, media, responsive behavior, and broken links.
6. Document rollback ownership and procedure.
7. Add the date and person who validated the steps on the current infrastructure.

## Release review questions

- Is the site hosted with the same Plesk/Gatsby workflow as April 2025?
- `npm run deploy` exists in `package.json`; is the GitHub Pages output still used and is the command maintainer-only?
- Does the team's deployment process rebuild on Drupal content changes?
- Which approvals/branch protection rules gate production?
- Who performs a rollback and where are private operational instructions stored?

**Sources:** *How to Deploy* (April 2025), *Webhook Research: Drupal Content Change Triggering Plesk Deployment* (historical research), *Drupal Guide* (Spring 2026).

## Release verification record for a Web lead

Before publishing an approved production runbook, record the **current** answers to these questions:

| Question | Required evidence |
| --- | --- |
| Which branch or tag is deployed? | Current repo settings and hosting configuration |
| What command or CI job creates the Gatsby build? | Actual `package.json` and workflow configuration |
| What triggers a rebuild after Drupal edits? | Demonstrated CMS-to-build/release behavior |
| Who may initiate or approve production deployment? | Team-approved owner and permission policy |
| What happens when a release fails? | Confirmed rollback and incident-contact process |
| How is successful delivery checked? | Public smoke-test route and content check |

Until these are verified, the historical April 2025 `npm run deploy` / Plesk sequence is **reference material**, not a supported instruction for new contributors.
