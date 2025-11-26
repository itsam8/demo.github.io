# Dsync Automation Demo Site Foundation

This repository contains the static site foundation for the Dsync Automation demo experience. It includes reusable markup, shared styling tokens, and starter content blocks so downstream work only needs to focus on page-specific content.

## Project structure

```
/
├── base.html                # Copy-ready blueprint for new pages
├── index.html               # Overview/landing page example
├── solutions.html           # Solution catalog example page
├── systems.html             # Systems integration example page
├── contact.html             # Contact/CTA example page
├── assets
│   ├── css
│   │   └── styles.css       # Global design tokens, layout + components
│   ├── js
│   │   └── site.js          # Sticky nav, active link + mobile menu
│   └── img
│       └── .gitkeep         # Reserved for future local assets (optional)
└── docs
    └── remote-imagery.md    # Guidance for adding remote reference media
```

## Creating a new page

1. Duplicate `base.html` and rename it to the desired page.
2. Update the `<title>` tag and the `<body data-page="...">` attribute (the value must match the `data-nav` attribute of the corresponding link in the navigation menu).
3. Replace the placeholder hero, section, card, marquee, and media block copy with page content. The shared CSS already includes spacing, typography, and grid utilities for consistent layout.
4. If a page requires additional sections, reuse the provided structural classes (`section`, `section__header`, `card-grid`, `media-block`, `marquee`, etc.) to stay on-brand.

## Global styling

`assets/css/styles.css` centralizes:
- Brand color tokens (deep blue, steel gray, electric cyan, off-white)
- Typography stacks (Montserrat/Inter for headings, Source Sans/Work Sans for body)
- Spacing scale utilities and CSS grid shortcuts
- Button styles, cards, marquee strips, and media blocks
- Sticky top navigation, active state styling, and responsive behavior down to mobile

No build tooling is required. Open any HTML file in a browser or serve the directory via a lightweight HTTP server (e.g., `python3 -m http.server`).

## Navigation behavior

The sticky navigation automatically highlights the active page and provides a collapsible mobile menu:
- The `<body>` element defines the logical page via `data-page`
- Links declare `data-nav` keys; matching items receive the `is-active` class
- `assets/js/site.js` manages mobile toggling, focus states, and scroll styling

## Remote reference imagery

Guidance for linking diagrams, schematics, and other remote imagery is documented in [`docs/remote-imagery.md`](docs/remote-imagery.md). Follow those steps whenever assets must stay remote instead of being committed locally.
