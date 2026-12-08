# EmpathyBytes — Web Documentation

**Web team knowledge base · GitHub-first documentation**

This hub organizes the Web team's maintained instructions separately from the project's historical notes. It covers only **Web-related** materials selected from the EmpathyBytes Google Drive; it is not a mirror of the full Drive.

> **Migration review draft:** Drive materials were reviewed, and the public repository `master` branch, `package.json` and Gatsby source configuration were checked on December 1, 2026. Fresh-device setup, Drupal permissions, production deployment and current design rules still need team validation.

## Browse the documentation

| Section | Description |
| --- | --- |
| **[Onboarding](onboarding/README.md)** | Development setup, GitHub workflow, and training |
| **[Documentation](documentation/README.md)** | Frontend, Drupal, GraphQL, deployment, and troubleshooting |
| **[Archive](archive/README.md)** | Historical guides and technical resources |
| **[Notebooks](notebooks/README.md)** | Web team notebook conventions and approved examples |

## Your first contribution

1. Follow the [local setup checklist](onboarding/general.md) and run the site.
2. Read the [branch, commit, pull request and review guide](onboarding/github-workflow.md).
3. Follow the [frontend](onboarding/frontend.md) or [backend](onboarding/backend.md) learning path.
4. Complete a small [training task](onboarding/training.md), if requested by your lead.
5. Use the [contribution checklist](documentation/contributing.md) when writing code or documentation.

## Find a technical reference

| Topic | Read |
| --- | --- |
| How Gatsby, React, Drupal and GraphQL connect | [Architecture](documentation/architecture.md) |
| Reusable components, responsive behavior | [Frontend development](documentation/frontend.md) |
| Adding/editing CMS content | [Drupal editorial guide](documentation/drupal.md) |
| Query data and handle media | [GraphQL walkthrough](documentation/graphql.md) |
| Style, UI accessibility and design source | [Styling and accessibility](documentation/style-guide.md) |
| Local errors and investigation | [Troubleshooting](documentation/troubleshooting.md) |
| Production releases | [Deployment — requires maintainer approval](documentation/deployment.md) |
| Updating these docs | [Documentation maintenance](documentation/maintaining-docs.md) |

## What counts as current?

- **Onboarding** is a sequence to help a new Web contributor get started.
- **Documentation** is the maintained technical source of truth; each topic should live on one canonical page.
- **Archive** records earlier documents and discoveries. It is **not** an instruction manual for the current site.
- **Notebooks** is reserved for approved Web-relevant examples; generic weekly VIP notebooks are not automatically Web docs.

**Safety and review:** Never publish passwords, tokens, private invitation links, personal records, internal webhook URLs, or privileged admin runbooks to a repository without explicit authorization and a visibility review. When a source conflicts with the current repository, prefer the checked-out code and a maintainer's review over a dated Drive document.

**Destination repository:** [`EmpathyBytes/empathy-bytes-2025-2026`](https://github.com/EmpathyBytes/empathy-bytes-2025-2026) is **public**, with `master` as its listed default branch when checked. The GitHub Pages deployment references are inconsistent with older Drive/Plesk instructions; production release remains unverified.
