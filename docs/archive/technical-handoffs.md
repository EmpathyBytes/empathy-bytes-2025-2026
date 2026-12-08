# Historical Web technical handoffs (review before reuse)

> This page is historical context only. An item appearing here does **not** mean the bug, design or research idea remains open or has been implemented. Historical sources remain in Google Drive. Public GitHub Markdown deliberately omits direct Drive document links until the team confirms they are intended to be public.

| Topic | Historical source | What the old notes say | Before promoting to current guidance |
|---|---|---|---|
| Gatsby/custom 404 | Fall 2024 Knowledge Board | Custom 404 was reportedly not the deployed 404 at that time | Test current build and routes |
| React/CSS cleanup | Spring 2025 Knowledge Board | Notes discuss old variables, stale comments and responsiveness concerns | Review current source files first |
| Drupal/GraphQL caching | Spring 2025 Knowledge Board | Proposals include caching, pagination and query optimization | Benchmark and obtain backend review |
| Drupal→Plesk automation | Webhook research | Experimental Drupal Playground tests and CI/CD ideas | Confirm current production deployment; never publish private webhook URLs |
| React query templates | GraphQL→React walkthrough | Explains Gatsby page context, query variables, React props | Check real filenames and GraphQL schema |
| Mobile/accessibility handoff | Spring 2026 resources | Mentions responsive work and further mobile checks | Review current pages and designs |

## Legacy policy

1. Keep a date, original source, and why the item is historic.
2. Never prescribe an archived workaround without testing it in the current repo.
3. Promote confirmed information into **one** page under [`Documentation`](../documentation/README.md) and link back here for history.
4. Avoid copying named student records, permissions, private URLs or oversized media into GitHub.
