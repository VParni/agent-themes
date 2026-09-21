import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { agent, heroImages } from '@/data/agent'

const phoneHref = `tel:+1${agent.phone.replace(/\D/g, '')}`
const emailHref = `mailto:${agent.email}`

/**
 * Prev/next arrows sit directly over unpredictable photography, so their
 * focus ring uses --on-media (verified high-contrast against the
 * scrim-backed control surfaces) rather than --accent, which is nearly
 * the same luminance as the scrim and would be invisible.
 */
const arrowFocusRing =
  'focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--on-media)] focus-visible:outline-offset-[var(--space-1)]'

/** Dots sit below the hero on the plain page background at every breakpoint now. */
const dotFocusRing =
  'focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[var(--space-1)]'

function DotIndicators({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  return (
    <div className="flex items-center gap-[var(--space-1)]">
      {heroImages.map((img, i) => (
        <button
          key={img.url}
          type="button"
          aria-label={`Show photo ${i + 1} of ${heroImages.length}`}
          aria-current={i === index ? 'true' : undefined}
          onClick={() => onSelect(i)}
          className={`flex h-[var(--space-4)] w-[var(--space-4)] items-center justify-center ${dotFocusRing}`}
        >
          <span
            aria-hidden="true"
            className={`h-[var(--space-2)] w-[var(--space-2)] rounded-[var(--radius)] ${
              i === index ? 'bg-[var(--foreground)]' : 'bg-[var(--muted-foreground)]/50'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

export function Hero() {
  const [index, setIndex] = useState(0)
  const image = heroImages[index]

  function goTo(nextIndex: number) {
    setIndex((nextIndex + heroImages.length) % heroImages.length)
  }

  return (
    <>
      <header className="relative h-[var(--hero-height)] w-full overflow-hidden">
        <img
          src={image.url}
          alt={image.alt}
          className="absolute inset-0 h-full w-full [filter:var(--image-filter)] [object-fit:var(--image-fit)]"
        />

        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => goTo(index - 1)}
          className={`absolute top-1/2 left-[var(--gutter)] hidden h-[calc(var(--space-4)*2)] w-[calc(var(--space-4)*2)] -translate-y-1/2 items-center justify-center rounded-[var(--radius)] bg-[var(--scrim)] text-[var(--on-media)] lg:flex ${arrowFocusRing}`}
        >
          <ChevronLeft aria-hidden="true" className="h-[var(--space-4)] w-[var(--space-4)]" />
        </button>

        <button
          type="button"
          aria-label="Next photo"
          onClick={() => goTo(index + 1)}
          className={`absolute top-1/2 right-[var(--gutter)] hidden h-[calc(var(--space-4)*2)] w-[calc(var(--space-4)*2)] -translate-y-1/2 items-center justify-center rounded-[var(--radius)] bg-[var(--scrim)] text-[var(--on-media)] lg:flex ${arrowFocusRing}`}
        >
          <ChevronRight aria-hidden="true" className="h-[var(--space-4)] w-[var(--space-4)]" />
        </button>

        <p role="status" aria-live="polite" className="sr-only">
          {`Showing photo ${index + 1} of ${heroImages.length}: ${image.alt}`}
        </p>

        <div className="absolute bottom-[var(--space-6)] left-[var(--gutter-mobile)] right-[var(--gutter-mobile)] flex max-w-[var(--measure)] flex-col gap-[var(--space-2)] rounded-[var(--radius)] bg-[var(--scrim)] px-[var(--space-4)] py-[var(--space-3)] text-[var(--on-media)] sm:right-auto sm:left-[var(--gutter)]">
          <div className="flex flex-col gap-[var(--space-1)]">
            <h1 className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-1)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)]">
              {agent.name}
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)]">
              {agent.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step--1)] leading-[var(--leading-normal)]">
            <a href={phoneHref}>{agent.phone}</a>
            <a href={emailHref}>{agent.email}</a>
          </div>
        </div>
      </header>

      <div className="flex justify-center py-[var(--space-3)]">
        <DotIndicators index={index} onSelect={goTo} />
      </div>
    </>
  )
}
