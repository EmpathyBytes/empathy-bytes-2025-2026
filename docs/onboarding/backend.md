# Backend onboarding: Drupal and GraphQL

Start here if your task involves content, CMS fields, or data that appears on the website. You can read and inspect the code without changing Drupal.

## 1. Understand the flow

1. **Drupal** stores content such as articles, collections, and media.
2. **Gatsby** gets that content through its configured Drupal data source.
3. **GraphQL** lets a page request the fields it needs.
4. **React** renders the returned data.

Read the [architecture overview](../documentation/architecture.md) for the bigger picture.

## 2. Look at a query in the project

1. Start the site with `npm run develop`.
2. Open `http://localhost:8000/___graphql` if the local GraphQL explorer is available.
3. Find a query in `src/pages/` or `src/templates/`.
4. Look up its content type and fields in the explorer.
5. Follow one returned value through to the React component that displays it.

Check optional fields. A media relationship may be missing, so components should not assume every record has an image.

## 3. Learn Drupal content editing safely

If your assigned task requires CMS changes, ask your lead for a **training or development environment** and appropriate permissions. Start by looking at an existing content type, its fields, taxonomy terms, and media relationships.

Do not change production content types, user permissions, or publish test content without approval. Never put account details or secret URLs into screenshots or GitHub issues.

## 4. Check what happens when content changes

Content updates in Drupal may not appear on the published Gatsby site until the site rebuilds. If something looks missing, check whether it is published, whether the GraphQL query includes the right fields, and whether a rebuild is needed.

**Next:** [Drupal editing](../documentation/drupal.md) · [GraphQL guide](../documentation/graphql.md) · [Training](training.md)
