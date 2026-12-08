# Backend onboarding: Drupal and GraphQL

**Starting point:** [General setup](general.md) and [Architecture](../documentation/architecture.md).

The team uses Drupal as its content source, Gatsby's Drupal integration to bring content into the site, and GraphQL queries to select fields for pages and reusable components. The Drive backend onboarding guide describes the flow as **Drupal → GraphQL → React → Gatsby**.

## What to learn first

1. **Drupal content types:** define kinds of content (such as article, collection or team member) and their fields.
2. **Taxonomy:** vocabularies and terms categorize and connect content.
3. **Media relationships:** images and audio are often stored as separate entities referenced by content.
4. **GraphQL:** query specific fields and relationships; inspect the schema before coding assumptions.
5. **Gatsby templates:** page templates receive query data and render React UI; programmatically generated pages may use context variables from `gatsby-node.js`.

## Safe learning workflow

- Ask a lead for **appropriate permissions** and a non-production practice environment.
- Inspect an existing content type's fields under Drupal's Structure interface.
- Look at a real query in the repository or Gatsby GraphiQL (`http://localhost:8000/___graphql`).
- Compare queried fields with a React component's props.
- Make changes only in the designated development/playground environment until approved.

## Example: understanding a media field

The backend source explains that Drupal content references can require nested GraphQL `relationships`. Use the explorer to inspect the exact types and field paths. A query shape seen in team materials looks like:

```graphql
query ExampleMedia {
  allMediaHgImage {
    nodes {
      name
      relationships {
        field_media_hg_image {
          uri { url }
        }
      }
    }
  }
}
```

This is an **illustrative schema-specific example** from prior project work, not a guarantee that the same field exists on every branch. Validate it in GraphiQL before relying on it.

## Content lifecycle

1. A contributor creates or updates content in Drupal.
2. The content must be in the intended publication state with required media/term relationships.
3. Gatsby obtains supported fields through its Drupal source and GraphQL layer.
4. Components/templates render the data.
5. Depending on the deployment setup, published content may require another site build before appearing publicly.

For detail, see [Drupal](../documentation/drupal.md), [GraphQL](../documentation/graphql.md), [Troubleshooting](../documentation/troubleshooting.md) and [Deployment status](../documentation/deployment.md).

## What not to do during training

- Don't edit production content, permissions, roles or content types without lead approval.
- Don't publish real user information or credentials in sample queries/screenshots.
- Don't treat the 2024–2025 playground URL or exercises as current until a lead confirms access.

**Source basis:** *Onboarding - Backend*, older *Web Dev (Backend) Onboarding*, *Drupal Guide* (Spring 2026), and Drupal/GraphQL training material (April 2025).
