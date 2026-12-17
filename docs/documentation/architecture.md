# How the website works

The EmpathyBytes website uses React and Gatsby to display content. Drupal manages some of that content, and Gatsby's GraphQL layer makes it available to pages and components.

```text
Drupal content and media
          |
          v
  Gatsby Drupal data source
          |
          v
       GraphQL
          |
          v
Gatsby pages and React components
          |
          v
   Built website
```

## Where to look in the code

| File or folder | Purpose |
| --- | --- |
| `gatsby-config.js` | Gatsby plugins, including Drupal sourcing |
| `gatsby-node.js` | Programmatically creates certain pages |
| `src/pages/` | Pages with file-based routes |
| `src/templates/` | Templates for content-backed pages |
| `src/components/` | React UI elements |

## Follow a content item

1. An editor creates or updates content in Drupal.
2. Gatsby's data source reads the published content and relationships that are available to it.
3. A page query requests the fields it needs.
4. A Gatsby page or template passes those fields to React components.
5. A Gatsby build produces the site served to visitors.

If a Drupal edit doesn't appear on the live site immediately, ask whether the published site needs to rebuild. If an image fails, inspect its relationship and URL. Some media is referenced by a remote URL rather than downloaded into Gatsby.

## Find an example

Open a template in `src/templates/`, locate its GraphQL query, and look for the code that passes the queried data into JSX. If you're looking at a generated page, check `gatsby-node.js` to see how its path and context are created.

**Next:** [GraphQL](graphql.md) · [Drupal](drupal.md) · [Frontend](frontend.md)
