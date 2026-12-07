# 02 Brand & Design System — Plan
**Phase 1 (gate) · Depends on:** nothing · **Unlocks:** all styling work

## Goal
User approves one visual identity; the design tokens and base components follow from it.

## Scope
- In: three style tiles, chosen brand's logo/favicon/tokens, base component set, dark mode tokens.
- Out: page layouts (Modules 04 and 07).

## Approach
1. Produce three one-page style tiles (A Midnight Route, B Forest Freight, C Graphite Signal), each with logo, palette, type and hero treatment.
2. **Gate:** the user picks one. No page styling before this.
3. Implement tokens as CSS variables for light and dark, then the base components.

## Risks
- Late brand change → everything reads tokens, so a switch is one file.
- Contrast failures in dark mode → validate AA when tokens are defined.

## Exit criteria
Brand approved; tokens pass AA contrast in both themes; base components documented.
