# 04 Frontend Shell — Spec

## Stack
React 19, Vite, TS, React Router, Tailwind v4, TanStack Query, React Hook Form, Zod, react-helmet-async, Lucide.

## Structure
`src/{pages,components,features,api,hooks,styles,lib}`; `api/` has one typed function per endpoint.

## Header
Top bar (phone, social, map link) · logo · Home · About · **Services** mega-menu (Primary 4, For Your Need 7, For Your Industry 8) · Careers · Contact · Customer Login · **Track Your Order** button · theme toggle. Sticky; drawer under the tablet breakpoint.

## Mega-menu a11y
Button with `aria-expanded`; Enter/Space opens, Esc closes and returns focus, arrow keys move between links, Tab leaves naturally.

## Footer
CTA band · address/email/social · Home, About, Services, Latest Articles, Corporate Responsibility, FAQs, Privacy, Terms, Data & Security, Accessibility Plan, Complaints/Quote/Experience (→ Contact), Customer Login.

## Behaviours
Theme persisted in `localStorage` (try/catch) · cookie banner stores choice, no analytics · scroll reveal and count-up skip under reduced motion.

## Acceptance
Every route reachable from header/footer, keyboard-only navigation works, no console errors.
