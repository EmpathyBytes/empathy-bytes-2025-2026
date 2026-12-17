# Frontend onboarding

Most frontend work here involves React components, Gatsby pages, and CSS. Start by looking at an existing page before creating anything new.

## 1. Open a page and follow its components

1. Open `src/pages/` and choose a page related to your task.
2. Look at the React components it imports from `src/components/`.
3. Find the styles in `src/styles/` or wherever that component imports its CSS.
4. Run `npm run develop`, open the page in your browser, and compare what you see with the code.

A Gatsby file in `src/pages/` normally creates a route. Shared pieces like cards, navigation, and page sections belong in reusable components when several pages need them.

## 2. Make a small UI change

1. Confirm the expected result from your ticket or Figma design.
2. Reuse an existing component where possible.
3. Keep new styles specific to the component so they don't unexpectedly change other pages.
4. If the page uses Drupal data, inspect the relevant query before changing field names.
5. Test the change in your browser.

## 3. Test different screen sizes

Use browser developer tools to check a narrow phone view, a medium window, and desktop. Look for overflowing text, cropped images, and buttons that become hard to tap. Check keyboard navigation and image alt text as well.

## 4. Know where content comes from

Some text and images are stored in Drupal rather than in the React component. A Gatsby GraphQL query can fetch that content and pass it to the page. See [GraphQL](../documentation/graphql.md) if you need to trace a field or image URL.

## Try this

Choose an existing component. Find where it's used, describe its props, and identify one small improvement you could make. Ask your lead before changing global CSS.

**Next:** [Your first contribution](first-contribution.md) · [Frontend reference](../documentation/frontend.md)
