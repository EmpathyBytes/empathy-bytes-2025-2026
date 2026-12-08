# Frontend technical reference

Frontend work generally combines **Gatsby pages**, **React components**, and **CSS**, optionally consuming GraphQL data from Drupal. The historical Frontend Onboarding and Style Sheet emphasize responsive layouts and shared visual patterns.

## Code organization

- Page-specific composition: `src/pages/`.
- Reusable UI building blocks: `src/components/`.
- Shared styles: `src/styles/`.
- Data-backed repeated page formats: `src/templates/`.
- Prefer explicit props for content rather than burying route-specific content inside shared components.

## Styling and breakpoints

Use readable scaling, flexible containers and layout breakpoints chosen for content rather than arbitrary device labels. Test narrow screens, intermediate widths, and desktop. Keep image aspect ratios and ensure captions and controls remain visible.

The 2025 Style Sheet names **Roboto Slab** for headings and **Roboto** for body text, and lists colors including `#003057`, `#004B87`, `#F6F8F9`, `#857437`, `#E0BB56`, and `#D9D9D9`. These are **historical references**, not a verified replacement for the current Figma design system. See [Style & accessibility](style-guide.md).

## Content-backed components

1. Identify needed Drupal fields in a page query.
2. Handle missing or optional fields before rendering.
3. Pass data to shared components via props.
4. Use appropriate image alt text and a stable key for list items.
5. Test the same page at mobile and desktop sizes.

## Common pitfalls

- Hard-coded localhost or deployed-site URLs in navigation links.
- Repeated CSS selectors with global side effects.
- Bundling large media files into Git rather than using the approved media workflow.
- Assuming a Drupal relationship always contains data.
- A page that renders at one screen size but overflows at another.

See [Architecture](architecture.md), [GraphQL](graphql.md), [Style & accessibility](style-guide.md), and [Troubleshooting](troubleshooting.md).
