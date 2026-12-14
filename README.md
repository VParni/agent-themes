Agent Themes

Live site: (https://agent-themes.vercel.app/)

One real estate agent website, one set of content, three genuinely different themes, switchable live from the header.

I built this to explore a question I care about as a designer: can a theme be pure design work? Here, a theme is a data object. No component contains a font, color, size, or spacing value. Switching themes swaps about 38 CSS custom properties, and the whole site re-renders as a different design direction.

The three themes
Editorial — light Fraunces headings over Inter, warm cream and sage palette, generous whitespace, borderless cards, and a warm golden treatment applied to all photography through a single image-filter token.
Modern — Geist as a single family, a tight 1.2 type scale, dense cards with hairline borders, contained photography, and a cool blue accent.
Warm — Source Serif 4 with Source Sans 3, terracotta accent, softer 16px radius, and a wider reading measure.

They differ in typography, spatial rhythm, and how photography is treated, not just color. Three palettes on one layout would have been a color picker, not a theme system.

How it works

theme object → css-vars mapper → ThemeProvider → document root → components

src/lib/theme/types.ts defines the contract every theme must satisfy, so a theme can't ship with a missing token.
editorial.ts, modern.ts, warm.ts are plain data.
registry.ts is the list of themes. The theme switcher reads from it, so a fourth theme gets a button automatically.
Components only read tokens.

The test: after building the whole site in Editorial, adding Modern and Warm required zero component changes.

Where it broke, and what I learned: switching Modern to contained images changed layout, not just appearance, so image fit and image inset had to become tokens together. I also split surface borders from focus-ring width, so removing borders in Editorial could never make keyboard focus invisible.

Accessibility

Accessibility is my background (I'm working through DHS Trusted Tester for Section 508), so it was a requirement from the first commit, not a pass at the end.

Every text and background pairing is checked against WCAG 2.2 AA in all three themes. One real catch: Warm's first terracotta accent was 4.12:1, so it was darkened to 5.58:1.
Skip link, visible focus states throughout, semantic landmarks and heading order.
Listing details open in a dialog with a focus trap, Escape to close, and focus returned to the card that opened it.
The hero image rotation is manual only, no autoplay, with an aria-live announcement and alt text that updates with each image.
The mobile menu uses aria-expanded and returns focus to its toggle on close.
Fair housing

Listing and service copy describes properties and services, never the buyer. No "family-friendly," "safe neighborhood," or "near great schools," and "primary bedroom" instead of "master." Those rules live in the project brief so every generated line of copy follows them.

How I worked with AI

Built with Claude Code (Sonnet by default, Opus when a problem got stuck), in VS Code.

What I decided: I wrote CLAUDE.md, the project brief Claude Code reads every session: the token contract, the "no hardcoded values" rule, accessibility and fair housing requirements. I set the type scales, spacing, palettes, and layout, and reviewed every change in the browser.

What AI did: scaffolding and config, the provider and type plumbing, TypeScript fixes, and contrast calculations.

Where I overrode it:

It swapped my specified accent for its own burgundy. I caught the drift and restored the palette I chose.
It sized the hero with the listing-card image ratio, which would have produced a sliver of sky on desktop. I gave the hero its own height token.
It styled text over photos with the accent's foreground color. I separated that into its own "on-media" token so changing the accent can't break hero legibility.
I rejected several photo sets because the light didn't match, and chose a single image-filter token per theme instead of hunting for perfect stock.
Stack

Vite, React, TypeScript, Tailwind CSS v4, shadcn/ui, deployed on Vercel.

Credits

Dana Ruiz and Millbrook Valley are fictional. Photography from Unsplash and Pexels; photographers are credited in the site footer.

Next
A listing detail page with real routing
Per-theme motion guidelines that respect prefers-reduced-motion
A fourth theme contributed by someone else, as a true test of the contract
