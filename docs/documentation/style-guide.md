# UI style and accessibility reference

> **Review status:** Adapted from *Style Sheet* (updated April 30, 2025), *Onboarding - UX Basics*, and newer Web knowledge transfer. The latest Figma/design lead decision takes priority where it conflicts with this historical baseline.

## Historical design baseline

| Element | 2025 source guidance |
|---|---|
| Heading font | Roboto Slab, bold |
| Body font | Roboto |
| Palette | `#003057`, `#004B87`, `#F6F8F9`, `#857437`, `#E0BB56`, `#D9D9D9` |
| Layout | Responsive sizing, alignment consistency, Flexbox where appropriate |
| Media | Coordinate with Media Team; keep CMS-managed assets easy to update |
| Copy | Clear, concise, accessible language describing EmpathyBytes work |

**Do not blindly use historical fixed card widths, border-radius values or right-alignment requirements** across the redesigned site. Confirm reusable design tokens and responsive behavior with current Figma frames.

## Accessibility checks for PRs

- Images with meaning should have useful text alternatives. Decorative elements need appropriate treatment.
- Headings follow a meaningful order and buttons/links have descriptive labels.
- Interactive controls are keyboard reachable and focus is visible.
- Text contrasts with its background and remains legible at smaller widths.
- Galleries/carousels have accessible controls and should not obscure captions or trap keyboard focus.
- Mobile layout supports readable text and content without horizontal scrolling.

The Spring 2026 Web notes emphasize ongoing **mobile audits** and ensuring Media supplies optimized, high-resolution assets earlier. These are actionable review priorities, not a claim that all pages are currently fixed.

## Working with Media and design contributors

1. Obtain approved images/assets and metadata (including alt text where appropriate).
2. Agree on display/crop behavior and responsive layout before building a new gallery.
3. Keep Drupal-backed assets replaceable without editing every React component.
4. Review the implemented page against approved Figma frames on desktop and mobile.

**Sources:** *Style Sheet*, *Onboarding - UX Basics*, Spring 2026 Web training/knowledge-transfer documents.

## Accessible UI review checklist

For each redesigned Web page, reviewers should check keyboard navigation, visible focus, sensible headings, image alternatives, contrast, readable text sizes, and layouts that remain usable at phone widths. These checks supplement—not replace—the approved current Figma designs and team feedback.

The 2025 Drive stylesheet describes a historic palette and typography. **Do not apply it blindly** if the active Figma or updated CSS differs. Preserve the historic reference in the [source catalog](../archive/source-catalog.md) until a design lead verifies the current standard.

## Source-of-truth hierarchy

1. Current, approved Figma frames and decisions from the Web/design leads.
2. Reusable styles and tokens in the checked-out repository (`src/styles/`, including any current `colors.css`).
3. This page as a migration reference; the 2025 palette and fonts are **historical until approved**.

When these disagree, log the mismatch in the PR instead of silently enforcing historical values.
