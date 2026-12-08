# Frontend onboarding: React, Gatsby and responsive UI

**Starting point:** [General setup](general.md) → [GitHub workflow](github-workflow.md).

The historical Frontend Onboarding guide (last updated January 2025) covers React, Gatsby, responsive CSS, MUI Grid and Drupal-backed components. These concepts remain useful; references to an old `react-practice` branch are **not confirmed for the current repository**.

## React components and Gatsby pages

- Build a **reusable component** under `src/components/` when several pages share a UI pattern.
- Put route-specific composition under `src/pages/` and data-driven templates under `src/templates/`.
- Pass display values as props rather than hard-coding duplicated content in several components.
- Look for existing team components before adding a new pattern; keep styles discoverable under `src/styles/`.

Example of passing props:

```jsx
function FeatureCard({ title, description }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{description}</p>
    </article>
  );
}

// Used inside a page:
<FeatureCard title="Our Projects" description="Explore team work." />
```

## Responsive UI

The source guide teaches these core ideas:

- Prefer flexible layouts and relative sizing (`rem`, `%`, and appropriate viewport units) over fixed pixel sizes for every dimension.
- Use CSS media queries for changes in layout at smaller screen widths.
- Use MUI's responsive components where already appropriate in the codebase; avoid adding a library for a layout CSS can handle.
- Test actual page behavior using browser developer tools at mobile and desktop widths. Ensure image aspect ratios and readable content are maintained.

```css
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
@media (max-width: 700px) {
  .feature-grid { grid-template-columns: 1fr; }
}
```

## Working with Drupal content

1. Confirm the fields and media relationships with a backend contributor or [GraphQL reference](../documentation/graphql.md).
2. Use the page's GraphQL query to obtain content, then pass only the required fields to reusable components.
3. Resolve media paths correctly (some Drupal files supply relative URLs); avoid storing CMS-owned content in the repository without approval.
4. Handle missing images or optional fields gracefully.

## UI consistency and accessibility

- Use the team's [Design and content conventions](../documentation/style-guide.md) as a **historical baseline requiring current Figma verification**.
- Give useful images descriptive alt text; mark purely decorative images appropriately.
- Ensure links and buttons have meaningful labels, focus visibility and keyboard navigation.
- Test mobile layouts, not only desktop screenshots.

## Suggested first task

Choose one small existing component, identify its props, find where it is used, and explain how its stylesheet supports mobile layout. Then implement a small reviewed change that does not modify global styles unnecessarily.

**Source basis:** *Onboarding - Frontend*, *Style Sheet*, *Code Walkthrough: GraphQL Query to React Component*, and historical Web training materials.
