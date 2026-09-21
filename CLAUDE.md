# agent-themes

A themeable website for a real estate agent. One codebase, one set of content,
three genuinely different visual themes, switchable at runtime.

This is a portfolio piece demonstrating theme architecture: the idea that a
theme is pure design work, not a fork of the site.

## Stack

Vite, React 18, TypeScript, Tailwind v4, shadcn/ui. Deployed on Vercel.

## The one architectural rule

A theme is a data object. Components read design values from CSS custom
properties, never from hardcoded values.

This means:

- No component ever contains a font family, a hex color, a px spacing value,
  a border radius, or a font size literal.
- Every visual value comes from a CSS custom property set by the active theme.
- Adding a fourth theme means writing a new theme object. It must never
  require touching a component file.

If you find yourself writing `className="text-[18px]"` or `font-serif` or
`rounded-lg` with a fixed value, stop. That value belongs in the theme.

Tailwind utilities are fine when they reference theme tokens
(`text-foreground`, `bg-background`, `rounded-[--radius]`). They are not fine
when they hardcode.

## Theme token contract

Every theme object provides:

**Typography**
- `--font-display` — headings
- `--font-body` — body copy
- `--weight-display` — font-weight for display type
- `--step--1` through `--step-5` — the type scale, six steps
- `--leading-tight`, `--leading-normal`, `--leading-loose`
- `--tracking-display` — letter spacing for headings
- `--measure` — max line length for body copy

**Space**
- `--space-1` through `--space-8` — the spacing scale
- `--section-y` — vertical padding between major sections
- `--gutter` — horizontal page gutter
- `--gutter-mobile` — horizontal page gutter below the sm breakpoint (640px)

**Form**
- `--radius` — border radius
- `--border-width` — focus ring thickness (and any other border not
  covered by `--surface-border-width`)
- `--surface-border-width` — border width for cards, dialogs, and other UI
  surfaces (separate from `--border-width` so a theme can drop surface
  borders without weakening focus visibility)
- `--image-ratio` — aspect ratio for listing photography
- `--card-ratio` — aspect ratio for service cards at sm+ (dropped on
  mobile, where cards are single-column and full-width)
- `--hero-height` — height of the full-bleed hero
- `--image-filter` — CSS filter applied to hero and listing photography
- `--image-fit` — CSS object-fit applied to hero and listing photography
- `--image-inset` — padding around contained photography (0 for cover)

**Color**
- `--background`, `--foreground`
- `--background-alt` — alternate section background, for banding
  between sections (defaults to `--background` if a theme doesn't use it)
- `--card-background` — always equal to `--background-alt` (a direct
  alias, not a separate per-theme value); used for listing cards
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--border`
- `--scrim` — overlay gradient color for text legibility over photography
- `--on-media` — type color for text set directly over photography
- `--footer-background`, `--footer-foreground` — the site footer's own surface colors

## Themes

Three directions. They must differ in typography and spatial rhythm, not just
color. Three palettes on one layout is a color picker, not a theme system.

### 1. Editorial (build this first)

High-contrast serif display, generous whitespace, large photography, minimal
ornament. Feels like a design magazine.

- Display: Fraunces (variable serif, high optical contrast)
- Body: Inter
- Type scale ratio: 1.333 — 14 / 18 / 24 / 32 / 43 / 57 / 76
- Leading: tight 1.05 on display, 1.65 on body
- Tracking: -0.02em on display
- Measure: 68ch
- Spacing scale generous: 4 / 8 / 16 / 24 / 40 / 64 / 96 / 160
- Section padding: 160px desktop
- Radius: 0
- Border width: 1px, used sparingly
- Image ratio: 3/2, full-bleed hero

### 2. Modern

Geometric sans, tight rhythm, dense listing cards, hairline rules. Feels like
a well-built product.

- Display and body: Geist or Inter, single family, weight contrast only
- Type scale ratio: 1.2 — 13 / 15 / 18 / 22 / 26 / 31 / 37
- Leading: 1.2 on display, 1.5 on body
- Tracking: -0.01em on display
- Measure: 60ch
- Spacing scale compact: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72
- Section padding: 96px desktop
- Radius: 6px
- Border width: 1px, used structurally
- Image ratio: 4/3, contained

### 3. Warm

Humanist type, softer forms, wider measure, more breathing room in the copy.
Feels approachable rather than austere.

- Display: Source Serif 4
- Body: Source Sans 3
- Type scale ratio: 1.25 — 14 / 17 / 21 / 27 / 33 / 42 / 52
- Leading: 1.25 on display, 1.7 on body
- Tracking: 0
- Measure: 72ch
- Spacing scale medium: 4 / 8 / 16 / 24 / 36 / 56 / 80 / 120
- Section padding: 120px desktop
- Radius: 16px
- Border width: 1px, soft color
- Image ratio: 16/10

All fonts load from Google Fonts.

## Content

One fictional agent working mid-market suburban homes. Four listings.

Sections, in order: hero, listing grid, listing detail, about, contact, footer.

### Copy rules — fair housing

Listing copy describes the property, never the buyer. Familial status,
race, religion, national origin, disability, and sex are protected classes,
and copy that signals a preferred buyer violates the Fair Housing Act.

Never write:
- "perfect for families", "family-friendly", "great for kids"
- "safe neighborhood", "quiet area", "good schools nearby"
- "walking distance to church", "exclusive community"
- "master bedroom" — use "primary bedroom"

Write instead:
- "Four bedrooms, 2,400 square feet"
- "Fenced rear yard, mature oaks"
- "Cul-de-sac lot, two-car garage"
- "Eight minutes to I-40"

Describe what is there. Let the reader decide whether it fits their life.

## Accessibility

Non-negotiable, in all three themes:

- Text contrast 4.5:1 minimum, 3:1 for large text. Check every theme, not
  just the default one.
- Visible focus states on every interactive element. Never `outline: none`
  without a replacement.
- Semantic HTML: real headings in order, `<nav>`, `<main>`, `<footer>`,
  `<button>` for actions and `<a>` for navigation.
- All images have meaningful alt text. Decorative images get `alt=""`.
- Full keyboard operability, including the theme switcher.
- Respect `prefers-reduced-motion`.

## Working conventions

- Build one section at a time. Verify in the browser before moving on.
- Commit after every working change.
- When a change is explained, explain what changed and why, not just that it
  is done.
- Do not add features that were not asked for. No blog, no animation library,
  no state management library.
- Design decisions — type scale, spacing, font choice, color — are made by
  the author, not generated. Implement the values given.
