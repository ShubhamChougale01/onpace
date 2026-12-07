# onpace Glassmorphism Kit

React + TypeScript components for a layered, frosted-glass interface. Brand content is onpace (demo data).

## Files

| File | Purpose |
|---|---|
| `glass.config.ts` | The glass tiers (`GlassVariant`), accent, gradient schemes and orbs. Single source of truth. |
| `glass.css` | Material styles, `@supports` fallback, mobile blur, focus and reduced-motion rules. |
| `GradientBackground.tsx` | Animated gradient plus floating orbs, `ocean` or `sunset` scheme. |
| `GlassNavbar.tsx` | Sticky bar: transparent at the top, glass after scroll, mobile sheet. |
| `Hero.tsx` | Glass hero panel and a floating elevated shipment chip, fade-up with blur clear. |
| `GlassCard.tsx` | Reusable panel: `variant`, `luminous`, `interactive`. |
| `Features.tsx`, `Pricing.tsx`, `Footer.tsx` | Sections built on `GlassCard`. |
| `GlassInput.tsx` | Inset glass field with label, hint, error and accent focus glow. |
| `GlassButton.tsx` | Primary (accent) and ghost (glass) buttons. Extra to the brief, used everywhere. |
| `GlassDemo.tsx` | Composes the full page. Mount it to preview. |

Dependencies: `react`, `react-dom`, `framer-motion`, `lucide-react`. Styling is plain CSS with variables, so no Tailwind setup is required. To move to Tailwind, copy the values in `GLASS` into `theme.extend` (`backdropBlur`, `backgroundColor` alpha tokens).

Use: `import { GlassDemo } from './glass-ui/GlassDemo'` and render it, or import single components.

## Glass tiers

| Variant | Layer | Blur (desktop / mobile) | White fill | Navy tint (desktop / mobile) | Edge | Top highlight |
|---|---|---|---|---|---|---|
| `light` | 1, background level | 24 / 12 px | 0.08 | 0.60 / 0.66 | 0.18 | 0.20 |
| `medium` | 2, primary panels | 20 / 10 px | 0.10 | 0.60 / 0.66 | 0.26 | 0.28 |
| `heavy` | 3, elevated | 14 / 8 px | 0.14 | 0.66 / 0.72 | 0.35 | 0.40 |

## Design rationale

**The material system.** Real frosted glass has three properties we can simulate: it scatters what is behind it (backdrop blur), it holds a little light of its own (the white fill), and its edge catches light (a 1px border and a bright top inner highlight). The three tiers vary those properties to build depth. The background layer is blurred hardest and filled least, so it reads as far away. The primary panel sits in the middle. The elevated tier has the least blur, the most fill and the brightest edge, so it reads as the closest sheet, which is why the floating shipment chip and the recommended pricing plan use it. A thin gradient edge, drawn with a masked pseudo-element, adds the glint of a bevel, and shadows are coloured from the background glow so panels look lit by their surroundings and never sit on plain black.

**Background and atmosphere.** Glass needs something worth refracting. The base gradient runs violet to ocean blue to teal, and three heavily blurred orbs in related colours drift slowly behind the panels. Because the hues are neighbours on the colour wheel, the glass picks up smooth colour shifts and no hard edges, which keeps the screen serene even though it is moving. The animation is slow, runs on transforms, and stops completely under `prefers-reduced-motion`. A `sunset` scheme (coral, gold, rose) shows how the same system carries a warmer brand.

**Readability strategy.** Translucency is the enemy of legibility, so the kit does not rely on blur alone. Each panel carries a dark navy tint under a light white fill, which keeps the surface luminance low wherever it overlaps the gradient, including the brightest teal, gold and cyan regions. Text is white for headings and `#F0F0F0` for body copy, with a faint text shadow. We computed contrast for every gradient stop and orb colour against all three tiers on desktop and mobile: the worst case for body text is 4.51:1 (the gold stop of the sunset scheme), and the ocean scheme stays above 5.7:1. Note a deliberate departure from the brief: its suggested white fills of 0.12 to 0.25 failed 4.5:1 over the teal and gold stops, so the white fill is lower and the tint carries the contrast. Hierarchy comes from strong size and weight contrast (Poppins 600 to 700 against Inter 400 to 500). Inputs are inset and darker than the panel around them, and every control has a visible accent focus ring.

**Cross-browser and performance.** Every `backdrop-filter` is paired with `-webkit-backdrop-filter` for Safari. An `@supports not` block swaps in a dense solid fill (0.90 tint) where backdrop blur does not exist, so text stays readable there. On screens 640px wide and under, blur is roughly halved and the tint is denser: this is cheaper on phone GPUs and keeps contrast, since a lighter blur lets more of the background through. Orbs use `will-change: transform` and `pointer-events: none`, animate only `transform`, and sit in one fixed layer. The page keeps few overlapping blurred surfaces at once: the navbar goes from no blur to blur only after scroll, and the mobile menu is a single extra panel. Hover effects use pseudo-elements and opacity or transform changes, with no layout shifts.

**The emotional impact.** Glass signals care, calm and precision: the surface feels expensive and a little futuristic, and the layering gives the interface a sense of space, so a tracking timeline or a quote form feels like an object you can reach. For a logistics brand this says "we can see every mile", because the interface itself is transparent while staying in control of what it shows. The soft motion and coloured light add warmth, so the premium feel does not become cold. Because contrast, focus and reduced motion are built in, the effect serves people rather than competing with them.

## Verification so far

- TypeScript strict typecheck passes for all components (React 18 types).
- Contrast computed from the real config values, as above.
- Not yet checked: visual rendering in a browser, Safari, and scroll behaviour. Do a pass in Chrome, Safari and a phone-sized viewport before choosing this for the client.
