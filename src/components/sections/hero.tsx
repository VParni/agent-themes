import { agent, heroImageUrl } from '@/data/agent'

const phoneHref = `tel:+1${agent.phone.replace(/\D/g, '')}`
const emailHref = `mailto:${agent.email}`

export function Hero() {
  return (
    <header className="relative h-[var(--hero-height)] w-full overflow-hidden">
      <img
        src={heroImageUrl}
        alt="Exterior of a gray wooden house with large windows and a covered porch"
        className="absolute inset-0 h-full w-full object-cover [filter:var(--image-filter)]"
      />
      <div className="absolute bottom-[var(--space-6)] left-[var(--gutter)] flex max-w-[var(--measure)] flex-col gap-[var(--space-2)] rounded-[var(--radius)] bg-[var(--scrim)] px-[var(--space-4)] py-[var(--space-3)] text-[var(--on-media)]">
        <div className="flex flex-col gap-[var(--space-1)]">
          <h1 className="font-[family-name:var(--font-display)] text-[length:var(--step-1)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)]">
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
  )
}
