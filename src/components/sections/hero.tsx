import { agent, heroImageUrl } from '@/data/agent'

/**
 * Height of the solid scrim "shelf" the text block sits on: two lots of
 * vertical padding, the h1's line box, the gap, up to two lines of tagline
 * (it can wrap on narrow viewports), and a margin buffer above that — all
 * in theme tokens, so the shelf tracks the type scale and spacing scale of
 * whichever theme is active.
 */
const scrimSolidHeight =
  'calc((2 * var(--space-6)) + (var(--step-5) * var(--leading-tight)) + var(--space-2) + (2 * var(--step-1) * var(--leading-normal)) + var(--space-4))'

const scrimStyle = {
  '--hero-scrim-solid-height': scrimSolidHeight,
  background: `linear-gradient(to top, var(--scrim) 0%, var(--scrim) var(--hero-scrim-solid-height), transparent calc(var(--hero-scrim-solid-height) + var(--space-8)))`,
} as React.CSSProperties

export function Hero() {
  return (
    <header className="relative h-[var(--hero-height)] w-full overflow-hidden">
      <img
        src={heroImageUrl}
        alt="Exterior of a two-story suburban home with mature landscaping"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0" style={scrimStyle} />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[var(--space-2)] px-[var(--gutter)] py-[var(--space-6)]">
        <h1 className="font-[family-name:var(--font-display)] text-[length:var(--step-5)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--on-media)]">
          {agent.name}
        </h1>
        <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-1)] leading-[var(--leading-normal)] text-[var(--on-media)]">
          {agent.tagline}
        </p>
      </div>
    </header>
  )
}
