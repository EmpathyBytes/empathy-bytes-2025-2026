# Site architecture and content flow

The team's guides identify **React + Gatsby** for the website and **Drupal** for managed content. Gatsby's Drupal sourcing exposes data that is queried and rendered in React pages and templates.

```text
Drupal content and media
        |
        v
  Gatsby Drupal source
        |
        v
 GraphQL page queries
        |
        +----> React components (props)
        |
        v
 Gatsby pages/templates --> static build --> hosted website
```

## The responsibilities of each layer

**Drupal** stores editor-managed content such as articles, collections, team members, taxonomy terms and media. Fields for one content type are not automatically valid for another; inspect the Drupal configuration and generated schema.

**GraphQL** selects exactly the fields needed by a page/template. Drupal media may be reached through nested `relationships` and a relative file URL that must be resolved against an approved media base URL.

**React** renders components, ideally reusing shared UI and styles. Data returned to Gatsby pages can be passed into components as `props`.

**Gatsby** provides file-based routes (`src/pages/`), templating (`src/templates/`) and build-time dynamic pages (`gatsby-node.js`). **A CMS edit may not immediately change a published static site** until it is rebuilt according to the team's deployment process.

## Worked trace: article-like page

1. An editor creates an **Article** in Drupal and associates media and taxonomy terms.
2. The Gatsby data source makes its fields available in the site's GraphQL schema.
3. A template (historically `src/templates/article.js`) queries a record, often by an ID provided from `gatsby-node.js` page context.
4. The template passes values such as title, body and associated media to React components.
5. The Gatsby build outputs a route that is served by the host.

The 2024 code walkthrough uses an `ArticleId: String!` GraphQL parameter to explain this concept. **The `gatsby-source-drupal` connection and published-entity filters were verified in public `master` on December 1, 2026; exact template filenames and query field names remain unverified.**

## Key implementation checks

- Verify Gatsby's Drupal plugin configuration in `gatsby-config.js` rather than hard-coding assumptions from prior semesters.
- Inspect relationships in GraphiQL; optional media fields may be `null`.
- Test relative Drupal media URLs and alt text.
- Verify the generated route, data query and rebuild behavior after content updates.
- Avoid connecting a public page directly to privileged Drupal administration endpoints.

**Sources:** *Onboarding - Backend*, *Code Walkthrough: GraphQL Query to React Component*, *Drupal Guide*, and historical Web Team knowledge boards.

## Repository-checked implementation facts (December 1, 2026)

- The public [`gatsby-config.js`](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/gatsby-config.js) configures `gatsby-source-drupal` with `apiBase: "jsonapi"`, `skipFileDownloads: true`, and caching options.
- It filters published article, collection, Olympics gallery image and Olympics timeline content. That makes publication status a first-line debugging check.
- Because file downloads are skipped in this configuration, a media field may require an appropriate Drupal URL rather than assuming a local Gatsby file exists.
- The public [`package.json`](https://github.com/EmpathyBytes/empathy-bytes-2025-2026/blob/master/package.json) declares Gatsby `^5.16.1`, React `^18.2.0` and `gatsby-source-drupal` `^6.14.0`. These are declared ranges, not proof of the deployed environment.

**Still unverified:** production hosting, current Drupal user roles, every page query, and live build triggers.
