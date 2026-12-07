# 02 Brand & Design System — Spec

## Brand options
| Option | Base | Primary | Accent |
|---|---|---|---|
| A Midnight Route | `#0B1F3A` | `#1D6BFF` | `#FF6B1A` |
| B Forest Freight | `#0F3D2E` | `#12A594` | `#F5A524` |
| C Graphite Signal | `#14161A` | `#6D4AFF` | `#B7F34A` |

## Tokens (CSS variables, light and dark)
`--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-primary`, `--color-accent`, `--color-border`, `--radius-md|lg` (16–24 px), `--shadow-soft`, type scale, spacing scale. Dark values live under `[data-theme="dark"]`.

## Theme behaviour
Header toggle; default from `prefers-color-scheme`; stored in `localStorage` inside try/catch; applied before first paint to avoid flash.

## Visual rules
Large hero with animated route-line motif · glass cards · soft shadows · count-up stats · sticky mega-menu · Lucide icons · CSS transitions only · no third-party logos.

## Component contracts
Accordion = disclosure pattern with `aria-expanded`; Tabs = roving tabindex with arrow keys; Buttons expose visible focus ring; all inputs have labels and error slots with `aria-live`.

## Acceptance
Approved tile, token file, AA-passing pairs, components demoed on a style page.
