# Frontend development

Use this guide when changing a page, building a React component, or fixing a layout.

## Find the code you need

- `src/pages/` contains website pages.
- `src/components/` contains reusable UI pieces.
- `src/styles/` contains stylesheets.
- `src/templates/` contains layouts for data-backed pages.

Open the page you're changing and follow its imports before adding a new component.

## Make a frontend change

1. Read the ticket and check any current design reference.
2. Reuse an existing component if it already does what you need.
3. Keep component-specific CSS local rather than changing global selectors without reason.
4. If the component uses Drupal data, inspect the actual page query and handle missing values.
5. Run `npm run develop` and test the affected route.
6. Check mobile, tablet-size, and desktop layouts. Make sure controls are usable with a keyboard and images have suitable alt text.

## Common issues

- **Layout looks fine on desktop but breaks on mobile:** inspect fixed widths and overflowing text.
- **A style change affects other pages:** look for shared CSS selectors.
- **An image is missing:** check its Drupal media relationship and URL.
- **A GraphQL field is undefined:** verify the schema and whether the field is optional.

For design details see [Style guide](style-guide.md). For data see [GraphQL](graphql.md). For debugging see [Troubleshooting](troubleshooting.md).
