# General Web onboarding

> **Status:** Repository path, `master`, `package.json` scripts and Gatsby Drupal plugin checked against the public GitHub `master` branch on December 1, 2026. Node version and full fresh-device setup still need testing. Do not use the old `empathy-bytes-2023`, `-2024`, or `-2024-2025` links for new development.

## 1. Understand the project

- **React** defines UI components and passes data through props.
- **Gatsby** maps files in `src/pages/` to routes and creates additional pages using templates and `gatsby-node.js`.
- **Drupal** is the content management system for articles, collections, team members and media.
- **GraphQL** exposes Drupal-backed content to Gatsby pages and templates.
- **Plesk** is described in the historical hosting guides; do not assume the original deployment process is unchanged.

[Read the architecture walkthrough](../documentation/architecture.md).

## 2. Prerequisites

1. Ask a Web lead for the necessary GitHub organization/repository permissions.
2. Install **Git**, **Node.js** and **VS Code** (or your preferred editor).
3. The observed repository uses Gatsby 5.16.1 and React 18.2.0 in `package.json`, with a committed lockfile. Check the active Node requirements before installing; the current Node version has not been confirmed. If development fails because of a version mismatch, ask before changing the dependency tree.
4. Obtain separate Drupal access **only if your ticket requires it**.

## 3. Clone and run locally

```bash
git clone https://github.com/EmpathyBytes/empathy-bytes-2025-2026.git
cd empathy-bytes-2025-2026
npm ci
npm run develop
```

Open `http://localhost:8000/`. If the project is configured to expose Gatsby's GraphiQL UI, open `http://localhost:8000/___graphql`.

**Why `npm ci`?** It installs the dependencies described by the committed lockfile without silently rewriting it. If the lockfile is missing or out of sync, stop and discuss the repository's intended install procedure.

## 4. Find your way around

| Location | Typical purpose |
|---|---|
| `src/pages/` | File-based routes, such as the homepage |
| `src/components/` | Reusable React UI components |
| `src/styles/` | Stylesheets, often paired with reusable components |
| `src/templates/` | Data-backed templates, including article or collection pages |
| `src/images/` | Bundled local assets; prefer approved Drupal media for CMS-owned content |
| `gatsby-config.js` | Gatsby configuration including `gatsby-source-drupal` |
| `gatsby-node.js` | Programmatic page generation |
| `package.json` / `package-lock.json` | Scripts and dependency versions |

Some folders may differ by branch; inspect the actual code rather than relying on historical diagrams.

## 5. Verified repository details

- Public repository: [`EmpathyBytes/empathy-bytes-2025-2026`](https://github.com/EmpathyBytes/empathy-bytes-2025-2026), base branch `master` when checked.
- `package.json` scripts include `develop`, `build`, `serve`, `clean`, and `deploy`. **Existence of `deploy` does not authorize a new team member to deploy.**
- `gatsby-config.js` configures `gatsby-source-drupal` against the EmpathyBytes Drupal origin with published-content filters.
- The current root README recommends `npm install`, while this guide proposes `npm ci` for reproducible lockfile installs. Both require validation on a clean machine.
- The root README references a 2023 deployment address despite the 2025–2026 repo; do **not** copy it into new current instructions.

**Checked sources:** [GitHub repository](https://github.com/EmpathyBytes/empathy-bytes-2025-2026), [package.json](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/package.json), [gatsby-config.js](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/gatsby-config.js).

## 6. First-day smoke test

- Homepage loads without a build-blocking error.
- A page other than `/` loads.
- You can locate one reusable component and the page that imports it.
- You can identify an example of Drupal-backed GraphQL data (if the configured source is available).
- You can stop the dev server with Ctrl+C without changing dependencies.

## 7. Troubleshooting and next steps

Start with [Troubleshooting](../documentation/troubleshooting.md). Read [GitHub workflow](github-workflow.md) and choose [Frontend](frontend.md) or [Backend](backend.md).

**Source basis:** Drive's *Onboarding - Web General Onboarding*, *Onboarding - Frontend*, *Onboarding - Backend* and *GitHub Guide*. Replaced obsolete repository and PR-flow instructions with current development guidance, subject to codebase verification.
