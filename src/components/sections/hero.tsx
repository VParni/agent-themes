import { agent } from '@/data/agent'

const heroImageUrl = 'https://placehold.co/2400x1600?text=Hero+Photograph'

export function Hero() {
  return (
    <header className="relative aspect-[var(--image-ratio)] w-full overflow-hidden">
      <img
        src={heroImageUrl}
        alt="Exterior of a two-story suburban home with mature landscaping"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:linear-gradient(to_top,var(--scrim),transparent)]"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[var(--space-2)] px-[var(--gutter)] py-[var(--space-6)]">
        <h1 className="font-[family-name:var(--font-display)] text-[length:var(--step-5)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--accent-foreground)]">
          {agent.name}
        </h1>
        <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-1)] leading-[var(--leading-normal)] text-[var(--accent-foreground)]">
          {agent.tagline}
        </p>
      </div>
    </header>
  )
}
