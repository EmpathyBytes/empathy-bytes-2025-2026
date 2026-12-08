# GraphQL with Drupal and Gatsby

The backend onboarding and December 2024 code walkthrough explain how Gatsby pages and templates request Drupal fields through GraphQL and pass the results into React components.

## Explore the schema first

1. Start the project with `npm run develop`.
2. Open `http://localhost:8000/___graphql` if the local Gatsby development environment exposes the explorer.
3. Search for the relevant content type and inspect **field names, nullability, nested relationships and media file paths**.
4. Add only the fields required by the consuming page or component.

Field names vary by content type and may change as Drupal's schema evolves. Avoid copying a historical query without checking it.

## A page query

```jsx
import * as React from "react";
import { graphql } from "gatsby";

export default function ExamplePage({ data }) {
  return <ul>{data.allMediaHgImage.nodes.map((image) => <li key={image.id}>{image.name}</li>)}</ul>;
}

export const query = graphql`
  query ExamplePageMedia {
    allMediaHgImage {
      nodes {
        id
        name
      }
    }
  }
`;
```

**Illustrative:** `allMediaHgImage` is a schema-specific type observed in prior Web work, not guaranteed on the current `master` branch. The example keys items by stable `id`; check the field exists in the local schema first.

## Media relationships

The original onboarding warns that media images and audio are often reached through GraphQL relationships, not direct scalar fields. For one previously used image type:

```graphql
query ExampleDrupalImages {
  allMediaHgImage {
    nodes {
      id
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

Validate the exact relation path, potential missing values and the source's returned URL format. Some image URLs are relative; resolve them against the approved Drupal media origin rather than concatenating an arbitrary prefix in every component.

## Programmatically generated pages

The Drive code walkthrough shows a template query accepting an ID parameter, and `gatsby-node.js` using `createPage` to pass page context. This lets the same template render many Drupal-backed articles or collections.

- `gatsby-node.js`: identifies records and creates paths with page context.
- `src/templates/...`: contains the query and React layout.
- Page query variable: matches the value supplied in page context.

**Verify** template names, GraphQL field names and URL alias rules in the current branch before turning historical examples into copy/paste production code.

## Debugging missing data

Check whether the Drupal item is published, its fields and relationships exist, the Gatsby schema has sourced the new data, the query returns records, and the site has been rebuilt when necessary. See [Troubleshooting](troubleshooting.md).

**Sources:** *Onboarding - Backend* (2024–25), *Code Walkthrough: GraphQL Query to React Component* (Dec 2024), *Drupal Guide* (Spring 2026).

## Practical query verification before editing a component

1. Run the repository's approved local development process, then open Gatsby's GraphQL explorer at `/___graphql` if enabled.
2. Search the explorer for the content type you need; avoid copying a field name from an old screenshot without checking it exists.
3. Query only fields needed by the page. For media, traverse the available `relationships` to the associated file and inspect the actual URL returned.
4. Test an item with **missing image/audio** data and ensure the component handles nulls rather than crashing.
5. Keep query code alongside the intended page/template, following the repository's actual patterns, and check the generated route locally.

The 2024 source walks through a template with a GraphQL variable (`$ArticleId: String!`) and a corresponding Gatsby `createPage` context. That pattern illustrates the relationship among a route, the query variable, and rendered props; **exact identifiers and filenames must be checked against the current code**.

Related: [Content lifecycle](content-lifecycle.md).
