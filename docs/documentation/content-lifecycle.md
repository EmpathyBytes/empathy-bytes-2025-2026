# Drupal content-to-website lifecycle

> Status: Review draft based on the Spring 2026 Drupal guide and backend onboarding. The production build trigger must be confirmed with a Web lead.

## The content path

**Drupal editor → published entity and related media → Gatsby's Drupal source → GraphQL query → React component/page template → Gatsby build → deployed website.**

This pipeline explains why **editing Drupal** and **seeing a changed public page** are separate events in a statically built Gatsby website.

## Example: an article with media

1. An authorized editor creates or updates an Article in Drupal and supplies required fields such as title, body, taxonomy terms, and approved media.
2. Media items are separate managed entities; queries may need a `relationships` traversal to reach the associated file.
3. Gatsby's Drupal source exposes the available data during development/build. The exact query field names depend on the **current schema**.
4. A page or template maps the data into React component props; Gatsby generates the route.
5. The production site only reflects new data after its approved rebuild/deploy process completes (subject to configuration).

## When media is missing

Follow this order and document the evidence in your issue:

1. Is the source content **published** and available to the intended viewer?
2. Is the media attached to the appropriate field? Does the underlying file exist?
3. Does the local GraphQL explorer return the relationship and URL you expect?
4. Is the URL relative? If so, does the code resolve it against the configured Drupal origin?
5. Does the component handle null or empty media gracefully?
6. Has the relevant site build been refreshed, and are caches affecting the result?

Do **not** change CMS schemas, role permissions or deploy production to troubleshoot without authorization.

Related: [Drupal editor guide](drupal.md) · [GraphQL examples](graphql.md) · [Troubleshooting](troubleshooting.md) · [Deployment](deployment.md).

**Source basis:** *Onboarding - Backend*, *Drupal Guide (Spring 2026)*, and *Code Walkthrough: GraphQL Query to React Component* in the provided Drive.
