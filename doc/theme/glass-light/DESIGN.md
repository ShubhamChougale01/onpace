# onpace Light Glass Kit

Bright, frosted liquid-glass interface on a soft daylight canvas. React + TypeScript, plain CSS with variables. Content is onpace demo data.

## Files

| File | Purpose |
|---|---|
| `glass.config.ts` | Glass tiers (`GlassVariant`), ink and accent colours, `daylight` and `meadow` canvases with pastel orbs. |
| `glass.css` | Material, floating navbar, buttons, inputs, layout, reduced-transparency and high-contrast fallbacks. |
| `GradientBackground.tsx` | Canvas `#F6F8FC` to `#EEF3FA` with drifting sky-blue, mint and peach orbs. |
| `GlassNavbar.tsx` | Floating glass bar, denser once scrolled, mobile sheet. |
| `Hero.tsx` | Headline, elevated tracking card, three glass feature cards. |
| `Metrics.tsx` | Four interactive metric cards plus a detail panel with seven-day bars. |
| `Pricing.tsx` | Monthly/yearly switch, selectable plans, summary bar. |
| `GlassCard.tsx`, `GlassButton.tsx`, `GlassInput.tsx`, `Footer.tsx` | Shared pieces. |
| `GlassDemo.tsx` | Full page. |

Dependencies: `react`, `react-dom`, `framer-motion`, `lucide-react`. Use: render `<GlassDemo />`, or import single components.

## Glass tiers

| Variant | Use | Blur desktop / phone | White fill desktop / phone | Edge | Top highlight |
|---|---|---|---|---|---|
| `light` | Footer, summary bar | 18 / 10 px | 0.42 / 0.60 | 0.70 | 0.80 |
| `medium` | Primary panels (your spec: 0.58, blur 18, saturate 150%) | 18 / 10 px | 0.58 / 0.72 | 0.80 | 0.95 |
| `heavy` | Elevated and selected: tracking card, chosen plan, metric detail | 22 / 12 px | 0.74 / 0.84 | 0.90 | 1.00 |

## Rationale

**Material.** Panels follow your recipe: `rgba(255,255,255,0.58)`, `backdrop-filter: blur(18px) saturate(150%)`, and a 1px white border at 0.8. Light glass on a light canvas risks vanishing, so each panel also gets three small cues: a hairline of dark ink at 5% outside the edge for definition, a cool inner shadow along the bottom, and a soft specular sheen over the top 38%. A 1px gradient edge (white to pastel blue) is drawn with a masked pseudo-element. Shadows are tinted blue and mint from the ambient glow and never plain black. Depth comes from the three tiers: the more elevated the element, the more opaque and bright it is.

**Atmosphere.** The canvas stays within `#F6F8FC` to `#EEF3FA`. Three low-saturation orbs (sky `#A9D8F5`, mint `#A8E6CF`, peach `#FFCBA8`) sit at 60% opacity behind a heavy blur, so the glass has colour to refract without any region becoming dark or busy. They drift slowly using transforms only, and stop under reduced motion. A `meadow` scheme swaps which colour leads.

**Readability.** All headings use `#0F172A` and body copy `#475569`, never white. We computed contrast against every canvas stop and orb colour under every tier on desktop and phone: headings are at least 14.1:1 and body text at least 6.0:1. Muted text on the plain canvas is 6.8:1. The primary CTA is `#1F5FD6` with white text at 5.7:1 and is 5.4:1 against the canvas, so the button edge is visible too. Inputs are lightly inset and white on focus, with a 4px accent ring and an error colour that is not the only cue (a message appears and the field is marked invalid).

**Fallbacks and performance.** Every blur has a `-webkit-` pair. Three fallbacks give dense solid panels: browsers without `backdrop-filter`, `prefers-reduced-transparency: reduce` (also dims the orbs and darkens borders), and `prefers-contrast: more` (also darkens the body text). On phones the blur is about halved and the fill denser, which is cheaper and keeps text clear. Hover effects change only opacity and transform. The page keeps few overlapping blurred surfaces at once.

**Interactions.** Metric cards are buttons with `aria-pressed`, and choosing one updates the detail panel (announced politely) and the bars. Pricing has a real switch (`role="switch"`) for billing, plans act as a radio group, the selected plan rises to the heavy layer, and the summary updates its price. All controls have keyboard focus rings and respond to hover, press and focus.

## Verification so far

- TypeScript strict typecheck passes.
- Contrast computed from the real config values, as above.
- Not yet checked: rendering in a browser (including Safari, and the reduced-transparency and high-contrast modes), and behaviour on a phone. Do that pass before choosing this for the client.
