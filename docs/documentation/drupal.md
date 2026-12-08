# Drupal content management

The Spring 2026 *Drupal Guide* documents how Web content is managed and how the static site receives published updates. **Only authorized editors should change production content**, and content-type or permission changes require a backend lead's approval.

## Core content concepts

| Concept | What it is | Where it matters |
|---|---|---|
| Content type | An editable structure with named fields | Article, Collection, Team Member and other content |
| Field / machine name | The stored property that queries reference | Connecting Drupal to GraphQL |
| Taxonomy | Vocabulary and terms used to categorize content | Teams, collections, tags |
| Media | Managed images/audio with associated files | Article graphics, galleries, audio |
| Publication state | Whether content is published or draft | Whether Gatsby should expose it |
| URL alias | Human-readable route associated with an item | Article/collection links |

## Typical editor workflow

1. Sign in through the **team-approved Georgia Tech authentication flow** using approved access.
2. Open Drupal's **Content** section and filter for the relevant content type.
3. Create or edit the item and complete its required fields.
4. Select appropriate taxonomy terms and add any required media relationships.
5. Check the URL alias rules for the content type and preview before publishing.
6. Confirm publication status and inspect the resulting GraphQL data where applicable.
7. If the public website does not reflect the edit, check the team's approved Gatsby rebuild/deployment process.

## Working with content types

The source guide describes **Structure → Content types → Add content type**, then **Save and Manage Fields**. This changes the underlying content schema and can affect Gatsby queries. Use a sandbox and get lead approval before creating, deleting or changing fields.

## Media troubleshooting

The source guide notes several common cases:

- An item is unpublished, so it does not appear as expected.
- A required media relationship is missing, and a page query returns a null field.
- A remote media path is relative and must be resolved against the proper origin.
- Drupal content changed, but the **published Gatsby build has not been refreshed**.
- Browser or build caching makes the old state appear temporarily.

Use [GraphQL](graphql.md) for query inspection and [Troubleshooting](troubleshooting.md) for a decision checklist.

## Administration boundaries

The original guide contains account creation and role/permissions instructions. Those details are **intentionally not copied** into a potentially public GitHub documentation tree. Keep approved administrative procedures in access-controlled team documentation.

**Source:** Google Drive *Drupal Guide — Empathy Bytes Drupal Documentation Spring 2026*. Administrative UI labels and deployment triggers require lead confirmation.
