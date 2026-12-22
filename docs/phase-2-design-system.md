# Phase 2 — Design system and site shell

This phase establishes the shared visual foundations for the portfolio. It deliberately does not add project content, biography, credits or the later section transitions.

## Design tokens

The canonical tokens live in `styles/tokens.css`:

| Token | Value | Role |
| --- | --- | --- |
| `--rv-black` | `#000000` | Page ground and portal plate |
| `--rv-barrel` | `#151716` | Mobile menu surface |
| `--rv-engraving` | `#ECEDE8` | Primary text |
| `--rv-scale` | `#8C908B` | Secondary text |
| `--rv-mark` | `#F5C518` | Focus ring and active-item tick |
| `--rv-report` | `#E6E8E3` | Credits surface for a later phase |
| `--rv-report-muted` | `#51554F` | Secondary text on report |
| `--rv-image-hold` | `#3A3D3A` | Portal image placeholder |

The same file defines spacing from 4px to 208px, layout gutters and page margins, type sizes, Archivo width-axis values, and the 160ms / 320ms / 600ms motion tokens. The global keyboard focus treatment is a 2px `mark` ring; the `.rv-on-report` surface switches to the dark `report-muted` ring. Components consume the CSS variables rather than declaring their own colour, spacing or duration values.

## Typography

Archivo is loaded once from the root layout through `next/font`, with its variable `wdth` axis enabled. The utility classes in the global styles expose the brief's display, title, lead, body and data styles. The body measure is capped at 68ch. The portal's vector wordmark remains independent of font loading.

## Grid and page shell

- Desktop: 12 columns.
- Tablet (768–1023px): 6 columns.
- Mobile (up to 767px): 4 columns.
- Page margin: `clamp(20px, 4vw, 64px)`.
- Gutter: `clamp(12px, 1.6vw, 24px)`.
- Content shell: maximum width 1920px.

Use `.rv-page-shell` for alignment and `.rv-grid` for editorial layouts. No card, radius, shadow or gradient system is introduced.

## Components

### SiteHeader

- Variants: `portal` (transparent) and `solid` (black ground after the portal sentinel crosses the header line).
- States: default, hover, focus-visible and current navigation item. The active item alone receives the short yellow vertical tick.
- Mobile: native `<dialog>` overlay, close button, body scroll lock with scroll-position restoration, and focus sent to the first link.
- Keyboard: native button activation with Enter/Space, Tab through links, Escape to close the modal dialog. Focus returns to the menu trigger.
- Screen-reader naming: header landmark, “Primary navigation”, “Menu” / “Close menu” button labels, and “Mobile navigation”.

### MenuOverlay

- Variants: closed (not in the top layer) and open (full-screen `barrel` surface).
- States: open, hover, focus-visible and current item.
- Keyboard: native dialog focus containment and Escape dismissal; opening moves focus to the first navigation link.
- Screen-reader naming: “Primary navigation” dialog and “Mobile navigation” landmark.

### SiteFooter

- Variant: dark editorial footer.
- States: default, hover and focus-visible for the home/back-to-top links.
- Keyboard: native anchor navigation with Tab and Enter.
- Screen-reader naming: “Site footer” landmark. Location and rights statement remain explicit placeholders until supplied.

## Deliberately deferred

The work index, project records, about content, credits table, contact block and their data validation belong to later phases. The nav anchors are already named so those sections can be added without changing the site shell.
