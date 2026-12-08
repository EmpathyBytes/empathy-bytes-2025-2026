# Web troubleshooting guide

The original *Backend Troubleshooting Guide* encourages reproducible issues, screenshots, and documented resolutions. This guide keeps that approach while avoiding uncontrolled dependency upgrades suggested in some old fixes.

## First: identify the failing layer

| Symptom | Check first |
|---|---|
| `npm ci` fails | Node/npm versions, lockfile status, registry/network access |
| Gatsby `develop` fails | Full terminal error and first failing plugin/query |
| GraphQL reports an unknown field | Current schema in `___graphql`, Drupal data source, query path |
| An image does not show | Media relationship, null field, relative URL, browser network request |
| New Drupal content is missing | Publication status, required fields, source refresh and rebuild |
| Page looks wrong on mobile | CSS breakpoints, fixed widths, image sizing and overflow |
| A deployment looks stale | Which build is deployed, approved process, cache/rebuild state |

## Reproduce and record

1. Check which branch and commit you are on (`git status`, `git log -1 --oneline`).
2. Save the **error text** and a small reproducible set of steps.
3. Note your Node/npm versions and operating system.
4. Identify whether the error also occurs on a clean current integration branch.
5. Create a GitHub issue and link the related PR once a fix exists.
6. Document the actual fix and whether it is specific to the local machine or general.

### Issue template

```text
Title: Brief symptom / affected page
Branch + commit:
Environment: OS, Node, npm
Expected behavior:
Actual behavior:
Steps to reproduce:
Error/log excerpt (redacted):
Screenshots (redacted, if useful):
Proposed fix / next diagnostic step:
```

## Gatsby and GraphQL

When a Gatsby data source is unavailable, GraphQL types can be missing and dependent pages may fail. Check the actual `gatsby-source-drupal` configuration, source accessibility and schema. **Do not immediately install `gatsby-source-drupal@latest` or upgrade Three.js**: the historical guide suggests broad upgrades, but they can create new incompatibilities and lockfile changes. Open a scoped dependency issue only if version drift is demonstrated.

For a stale local schema, ask the lead whether `gatsby clean` followed by `npm run develop` is appropriate. It clears generated build caches; capture the original error first.

## React rendering

Check the browser console, page query results, SSR/browser-only APIs and component imports before changing Gatsby configuration flags. The historical guide's `DEV_SSR` advice was configuration-specific and is **not a universal fix**.

## Escalation

If the problem involves production credentials, permissions, Drupal structure or Plesk deployment, stop and ask a Web/backend lead. Never paste tokens, access URLs or private logs into a public issue.

**Sources:** *Backend Troubleshooting Guide*, *Onboarding - Web General Onboarding*, *Drupal Guide*, historical Knowledge Boards.
