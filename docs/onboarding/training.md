# Web training exercises

The historical Drive contains **JavaScript/GitHub training**, **Drupal/GraphQL training**, **Figma training**, and standalone frontend/backend onboarding instructions. The exercises below preserve their learning goals while avoiding unverified old branch names and privileged production operations.

## Exercise A — Git and React fundamentals

**Original:** *Javascript/Github Training*, which referenced the `react-practice` branch and `starterCode.js` in an older repository. **Those exact files/branch have not been verified in the 2025–2026 repository.**

1. Complete [General setup](general.md) and [GitHub workflow](github-workflow.md).
2. Locate one existing reusable React component, explain the props it takes, and find its imports.
3. Create a tiny component or improve a small existing one on a separate training branch.
4. Test the page locally and create a PR (or draft PR) according to the lead's instructions.

**Success:** contributor can navigate the codebase, test changes, stage files intentionally and explain a PR.

## Exercise B — Drupal taxonomy and content types

**Original:** *Drupal/GraphQL Training* (updated April 30, 2025). Its major learning sequence is **inspect taxonomy → create a vocabulary and terms → create a content type with fields → add content → query it**.

1. Get permission to use a **designated training Drupal environment**; do not use production.
2. Inspect an existing vocabulary and understand how terms categorize content.
3. Create a sample vocabulary and at least two terms.
4. Add a sample content type with at least two fields, including an appropriate taxonomy relationship.
5. Add a sample content item, verify it is associated with the term, and inspect its available fields through the local GraphQL explorer if that training environment supports it.
6. Explain where a frontend page would consume the data.

**Success:** contributor can trace a safe practice content item through Drupal to GraphQL and can explain media relationships.

## Exercise C — responsive frontend review

1. Open an existing page in desktop and mobile browser views.
2. Identify where its layout changes and where text/images may overflow.
3. Suggest a small improvement consistent with current design conventions; obtain lead approval before updating shared styles.

## Exercise D — Figma/UX collaboration (optional)

The Drive has separate *Onboarding - Design* and *Onboarding - UX Basics* documents. Web contributors working from design specifications should learn how to inspect spacing, assets, components and accessibility requirements in the team's approved Figma source. Confirm the current design file with the design lead rather than reusing historical invitation links.

## Review and safety

Old exercises are a **source of ideas**, not a requirement to modify production Drupal. Record the reviewer, repository commit/branch and whether each exercise remains supported.
